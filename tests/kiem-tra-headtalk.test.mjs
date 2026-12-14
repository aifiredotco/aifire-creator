// Ca thử dựa trên các lỗi thật của một bản cắt bị trả lại: câu nói lặp còn sót, mất cả phần, cắt giữa tiếng, chọn nhầm take cũ.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chay, tmp } from './ho-tro.mjs';

const CAU = {
  hook: 'This whole poster started as a single picture and now I can move every part of it.',
  demo: 'I click directly on the headline and ask the tool to change the season.',
  cta: 'Grab our free content planner in the description and plan thirty days of posts.',
  ket: 'I would still check the colors before sending anything to a client.',
};
const SCRIPT = `TRẠNG THÁI: ĐÃ DUYỆT\nChủ đề: X\n\n[01] HOOK\n${CAU.hook}\n\n[02] DEMO\n${CAU.demo}\n\n[03] MID-CTA\n${CAU.cta}\n\n[04] TAKEAWAY\n${CAU.ket}\n`;
const khoi = (quote, start, end = start + 5, them = {}) => ({ source: 'Headtalk', start, end, section: 'X', quote, flags: [], ...them });
const TOT = [khoi(CAU.hook, 0), khoi(CAU.demo, 10), khoi(CAU.cta, 20), khoi(CAU.ket, 30)];
// Transcript nguồn: mỗi phần tử là [giây bắt đầu, câu]; mỗi từ dài 0,28 giây.
const tuGoc = cau => cau.flatMap(([t, c]) => c.split(' ').map((w, i) => ({ word: ` ${w}`, start: t + i * 0.3, end: t + i * 0.3 + 0.28 })));

function kiem(t, { ranges = TOT, script = SCRIPT, goc, speed = 1.2 } = {}) {
  const cwd = tmp(t), d = path.join(cwd, 'du-an');
  fs.mkdirSync(path.join(d, 'edit'), { recursive: true });
  if (script !== null) fs.writeFileSync(path.join(d, 'Script.txt'), script);
  if (ranges) fs.writeFileSync(path.join(d, 'edit', 'cutlist.json'), '﻿' + JSON.stringify({ speed, ranges }));
  const args = [d];
  if (goc) { fs.writeFileSync(path.join(d, 'goc.json'), JSON.stringify(goc)); args.push('--tu-goc', path.join(d, 'goc.json')); }
  const r = chay('edit-video/scripts/kiem-tra-headtalk.mjs', args, { cwd, giaLap: '' });
  const loc = dau => r.out.split('\n').filter(l => l.startsWith(dau));
  return { ...r, phai: loc('PHẢI SỬA |'), nghe: loc('NGHE LẠI |') };
}
const sach = r => { assert.equal(r.code, 0, r.all); assert.deepEqual([r.phai, r.nghe], [[], []]); };
const phai = (r, mau) => { assert.equal(r.code, 1, r.all); assert.ok(r.phai.some(l => mau.test(l)), r.all); };
const nghe = (r, mau) => { assert.equal(r.code, 0, r.all); assert.ok(r.nghe.some(l => mau.test(l)), r.all); };
const thay = (i, ...moi) => TOT.flatMap((k, j) => (j === i ? moi : [k]));

test('bản cắt sạch: không báo gì', t => sach(kiem(t)));

test('cụm nói hai lần liền nhau, trong cùng một khối', t =>
  phai(kiem(t, { ranges: thay(1, khoi('I click directly on the headline, I click directly on the headline and ask the tool to change the season.', 10)) }), /click directly on the headline/i));
test('cụm nói hai lần, nằm ở hai khối cạnh nhau', t =>
  phai(kiem(t, { ranges: thay(1, khoi('I click directly on...', 10, 12), khoi(CAU.demo, 13)) }), /nói lặp/));
test('nói lại đổi một từ vẫn bắt được', t =>
  phai(kiem(t, { ranges: thay(1, khoi('Because we would also be... Because we will also be using it later.', 10), khoi(CAU.demo, 16)) }), /because we w/i));
test('câu dở rồi nói lại từ đầu, cách nhau vài từ', t =>
  nghe(kiem(t, { ranges: thay(1, khoi('When I zoom in on it some of the smaller label parts and fruit stick. When I zoom in on it some of the smaller label parts changed.', 10), khoi(CAU.demo, 18)) }), /zoom in/i));
test('phép liệt kê cố ý thì không bắt', t =>
  sach(kiem(t, { ranges: thay(1, khoi(`${CAU.demo} We have got a new headline, we have got a different background, and no more ice.`, 10)) })));

test('mất cả một phần của script', t => phai(kiem(t, { ranges: thay(2) }), /\[03\].*MID-CTA/));
test('mất một câu trong phần còn lại', t => nghe(kiem(t, {
  script: SCRIPT.replace(CAU.demo, `${CAU.demo} The old model changed several tiny letters printed around the label.`) }), /\[02\].*tiny letters/));
test('nói khác script nhưng đủ ý thì không báo thiếu', t =>
  sach(kiem(t, { ranges: thay(1, khoi('So I can click right on the headline and then ask this tool to change the season for me.', 10)) })));
test('script kiểu "03. TÊN ĐOẠN" cũng đọc được', t =>
  phai(kiem(t, { script: SCRIPT.replace(/\[(\d+)\]/g, '$1.'), ranges: thay(2) }), /\[03\].*MID-CTA/));
test('script không phải bản đã quay: báo một dòng, không liệt kê từng câu', t => {
  const r = kiem(t, { script: '[01] A\nGoogle announced several unrelated products during yesterday morning keynote.\n\n[02] B\nPenguins usually travel together across frozen southern oceans every winter.\n\n[03] C\nBakers prepare sourdough loaves using flour water salt and patience.\n' });
  phai(r, /không phải bản đã đọc khi quay/);
  assert.equal(r.phai.length + r.nghe.length, 1, r.all);
});

test('điểm cắt còn tiếng', t => phai(kiem(t, { ranges: thay(1, khoi(CAU.demo, 10, 15, { flags: ['tight-end(-34.4 dB)'] })) }), /còn tiếng.*-34\.4 dB/));
test('điểm cắt nằm trong khoảng lặng thì thôi', t => sach(kiem(t, { ranges: thay(1, khoi(CAU.demo, 10, 15, { flags: ['tight-start(-63.9 dB)'] })) })));
test('cutlist không ghi độ to ở mép cắt: nói rõ là chưa kiểm', t => {
  const r = kiem(t, { ranges: TOT.map(({ flags, ...k }) => k) });
  sach(r);
  assert.match(r.out, /Chưa kiểm mép cắt/);
  assert.doesNotMatch(kiem(t).out, /Chưa kiểm mép cắt/);
});
test('khối không có chữ nào', t => nghe(kiem(t, { ranges: thay(1, khoi(CAU.demo, 10), khoi('', 16, 16.6)) }), /không có lời/));

const daGiu = [[0, CAU.hook], [10, CAU.demo], [20, CAU.cta], [30, CAU.ket]];
test('có lần nói sau mà bản cắt dùng lần trước', t =>
  phai(kiem(t, { goc: { segments: [{ words: tuGoc([...daGiu, [40, CAU.demo]]) }] } }), /lần nói sau.*0:40/));
test('lần nói trước bị bỏ, đang dùng lần cuối: đúng', t =>
  sach(kiem(t, { ranges: TOT.map(k => ({ ...k, start: k.start + 50, end: k.end + 50 })), goc: tuGoc([[2, CAU.demo], ...daGiu.map(([s, c]) => [s + 50, c])]) })));
test('lần nói sau bị bỏ dở: chỉ nhắc', t =>
  nghe(kiem(t, { goc: tuGoc([...daGiu, [40, 'I click directly on the headline and']]) }), /lần nói sau/));
test('có lý do giữ take trước thì chỉ nhắc', t =>
  nghe(kiem(t, { ranges: thay(1, khoi(CAU.demo, 10, 15, { note: 'last of 3. GIỮ TAKE TRƯỚC: lần sau bị ho' })), goc: tuGoc([...daGiu, [40, CAU.demo]]) }), /lần sau bị ho/));
test('một từ kéo dài bất thường: có thể máy gộp hai lần nói', t => {
  const goc = tuGoc(daGiu); goc.find(w => w.word === ' headline').end += 2;
  nghe(kiem(t, { goc }), /headline.*2\.3 giây/);
});

test('timestamp in theo bản clean để Creator tua tới nghe', t =>
  phai(kiem(t, { ranges: thay(1, khoi(CAU.demo, 10, 15, { flags: ['tight-start(-20 dB)'] })) }), /clean 0:04/)); // 5 giây / 1,2
test('thiếu cutlist', t => assert.equal(kiem(t, { ranges: null }).code, 2));
test('thiếu Script.txt', t => assert.equal(kiem(t, { script: null }).code, 2));
test('cutlist không có danh sách khối', t => assert.equal(kiem(t, { ranges: [] }).code, 2));
test('file --tu-goc không có mốc từng từ', t => assert.equal(kiem(t, { goc: { text: 'abc' } }).code, 2));
