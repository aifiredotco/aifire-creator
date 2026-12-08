# L6 — Prompt 6A (visual + motion) và 6B (âm thanh)

Nguồn: tab thứ hai của script L6 (Google Doc public). Chép nguyên văn để agent tham khảo cách viết prompt chỉ đạo Claude Code ở bước tinh chỉnh. Đường dẫn `F:\...` là thư mục máy quay của nhân viên, khi dùng phải thay bằng thư mục dự án thật.

Lưu ý: trong lời thoại L6, prompt âm thanh được gọi là "Prompt 6C" (mục 4.2), còn tab tài liệu ghi "PROMPT 6B". Nếu viết lại bài này, thống nhất một tên.

```text
PROMPT 6A
Act as a senior creative director, graphic designer, and motion designer specialising in premium branded commercials.
Our existing AcademyCommercial has the approved narrative, voiceover, and product imagery, but its visual design and animation still feel too much like a presentation.
Elevate the entire commercial using the following creative direction.
1. Working context
Read the relevant brand rules, approved Academy campaign brief, production storyboard, product assets, voiceover, and existing commercial source files.
Work exclusively within F:\AI-Fire-Video-Course-L6-Test.
Do not access sibling directories, previous experiments, unrelated files, external references, or online resources.
Use this prompt as your creative brief and proceed directly to implementation.
2. Graphic language — Porcelain & Ember
Develop a cohesive family of original, programmatically generated dimensional graphics that represent AI tools, prompts, workflows, and practical learning.
Create a small reusable graphic toolkit consisting of:
* Extruded command modules with prompt symbols and cursors.
* Dimensional tool tiles with original symbols representing AI, coding, apps, and automation.
* Modular learning units and layered geometric objects.
* Connecting grooves, pathways, and structural elements.
Use stylised 2.5D geometry, warm-white porcelain surfaces, orange-to-magenta gradients, consistent directional lighting, and soft contact shadows.
Establish a shared spatial projection and camera system so objects feel like they belong to the same physical environment.
Use brand magenta, gradient, white, and deep berry #8B2454 for newly designed typography. Avoid black and near-black typography.
Preserve original product imagery, UI colours, and official logo artwork.
Use neutral backgrounds when foreground elements are colourful. Avoid generic AI illustrations, excessive glow, decorative particles, and arbitrary floating ribbons.
3. Scene-specific visual storytelling
Opening — Information overload
Combine expressive kinetic typography with dimensional AI and command modules entering at different depths and staggered intervals.
Gradually increase visual density to communicate the difficulty of keeping up with AI tools and information.
Transition through coordinated convergence and alignment rather than a conventional slide transition.
Academy introduction — Finding clarity
Reorganise the scattered modules into a structured spatial arrangement.
Use connected transformations to develop an elevated branded surface carrying the Academy name and original logo.
Integrate genuine product imagery through camera movement, dimensional framing, and masking.
Avoid static headline-and-screenshot split layouts.
Structured learning — Lesson by lesson
Use learning modules that assemble into a meaningful visual metaphor for step-by-step progress.
Integrate two or three genuine curriculum titles into the composition, with sufficient reading time.
Make the distinction between conceptual illustrations and the real product interface clear.
Inside the Courses — Product discovery
Develop an expressive dimensional showcase using a variety of permitted course covers.
Shift the focal point through coordinated perspective, scale, framing, and surrounding object movement.
Integrate selected graphic modules into the product choreography.
Resolve into the genuine course library without relying on a conventional floating-card carousel.
The Path Forward — Visual payoff
Transform selected graphic elements into a spatial pathway representing direction and practical AI learning.
Move the camera along the pathway with controlled acceleration and deceleration.
Bring the elements together into a unified graphic form that reveals "Build practical AI skills."
Avoid repeating the staircase composition or using literal door panels.
Brand resolution
Transform the preceding graphic form into the CTA.
Reveal the original AI Fire logo without altering its geometry, proportions, or colours.
Create a clean, confident end card with the approved Academy identity, proposition, and "Explore the Academy" CTA.
Avoid redundant brand-name repetition. Maintain a stable, readable final hold.
4. Motion direction
Make graphic objects actively communicate the narrative through convergence, assembly, alignment, separation, and meaningful transformations.
Use one dominant visual action at a time, with supporting objects responding through coordinated trajectories and overlapping movement.
Use expressive easing, controlled acceleration, natural deceleration, and subtle follow-through.
Coordinate camera movement, typography, depth, framing, and object choreography.
Maintain spatial and visual continuity across scene boundaries.
Balance energetic animation with deliberate reading moments. Avoid repetitive zooms, independent entrances, excessive camera movement, and unnecessary animation.
5. Production constraints
Preserve the approved narration, campaign message, narrative progression, accurate product information, and CTA.
You may adjust scene durations and pauses between existing narration segments to improve visual rhythm and synchronization.
Do not rewrite, regenerate, stretch, or cut the spoken narration.
Maintain a total duration of 45–60 seconds at 1920 × 1080 and 30 fps.
Use permitted local assets and existing dependencies. Do not invent product features, interfaces, or outcomes.
Build reusable graphic and motion components where practical.
Do not add background music or sound effects yet.
6. Implementation and delivery
Preserve the existing commercial and create AcademyCommercialV3 as a separate composition.
Back up affected source files.
Check complex transformations on short frame ranges internally. Do not create separate prototype deliverables.
Inspect intermediate states, scene boundaries, spatial layering, clipping, typography, source image quality, and narration timing.
Run essential code checks.
Use the established F: temporary-file configuration.
Render one complete 960 × 540 review preview and two representative full-resolution PNG stills.
Save the outputs in:
F:\AI-Fire-Video-Course-L6-Test\06-Tool Tests\Lesson-06-Refinement
Provide a concise summary of the new graphic system, major creative improvements, reusable components, and remaining issues requiring human playback review.
Prioritise visual storytelling, sophisticated graphic design, and cohesive motion over the quantity of effects.

PROMPT 6B
Act as a professional sound designer and audio producer for premium branded commercials.
The latest refined AcademyCommercialV3 is now visually approved.
Complete its sound design while preserving the existing visual production.
1. Review the approved commercial
Inspect the latest refined commercial, its source timeline, approved narration, and brand audio guidelines.
Identify the key visual actions, transitions, product reveals, and narration gaps that would benefit from sound.
Use the actual animation timing rather than relying on the original storyboard.
Do not change the visual composition, animation timing, narration placement, or overall duration.
2. Create original background music
Develop an original modern electronic instrumental that complements our Porcelain & Ember visual identity.
Creative direction:
* Premium, optimistic, curious, and confident.
* Approximately 110–120 BPM, adjusted to suit the commercial.
* Warm synth bass, refined melodic plucks, light percussion, and subtle electronic textures.
* A memorable but restrained musical motif.
* Gradual development that supports the narrative and resolves naturally at the end.
Let the music build energy during visual transitions and narration gaps while remaining understated underneath speech.
Avoid repetitive corporate music loops, aggressive EDM, distracting melodies, and abrupt endings.
Generate original music programmatically using suitable locally available tools. Do not imitate existing songs, download commercial music, or use unapproved paid services.
3. Design purposeful sound effects
Create a cohesive family of original, tactile sound effects that complement our dimensional graphic objects.
Use selected sounds for:
* Digital activity and increasing visual density in the opening.
* Module convergence, alignment, and assembly.
* Important tutorial or learning-step interactions.
* Dimensional course reveals and product transitions.
* Movement along the spatial pathway.
* The final visual payoff, logo reveal, and CTA.
Consider soft clicks, controlled impacts, short directional whooshes, subtle digital pulses, and warm tonal accents.
Match every selected sound to the actual visual action at frame level.
Do not add sound effects to every moving object. Avoid excessive layering, harsh transients, loud impacts, and repetitive whooshes.
4. Mix the three audio layers
Keep the approved voiceover as the primary audio layer.
Balance the background music and sound effects around the narration.
Use smooth music ducking during speech and allow the music to breathe during natural pauses.
Maintain consistent perceived loudness and avoid masking important words.
Use approximately -14 LUFS integrated and a maximum true peak of -1 dBTP as working targets, adjusting the balance where necessary for clarity.
Check the mix for clipping, harsh frequencies, abrupt volume changes, and excessive sound effect density.
5. Implementation and delivery
Preserve the latest approved visual-only commercial.
Create a separate composition called AcademyCommercialWithSound, reusing the approved visual implementation without duplicating the narration.
Keep the original 47-second timeline and existing video settings.
Save the original music and sound effects separately in the project's 05-Audio folder.
Keep the audio layers and their timing and volume controls editable and reusable for future campaigns.
Use existing dependencies and the established F: temporary-file configuration.
Run essential code and audio checks.
Render one complete 960 × 540 review preview with the finished sound mix. Use the renderer configuration required by the approved visual composition.
Save the preview in the project's 06-Tool Tests/Lesson-06-Refinement folder.
Provide a concise sound cue sheet showing the selected sound events, their timestamps, and their purpose.
Report the measured audio levels and any limitations requiring human listening review.
If suitable local audio generation is unavailable, report the limitation rather than silently substituting copyrighted music or low-quality generic audio.
Do not redesign the visuals, regenerate the narration, or render the final full-resolution commercial yet.
```
