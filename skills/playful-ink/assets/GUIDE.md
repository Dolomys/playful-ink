# Playful Ink · Art direction guide

Think of a pocket game printed on warm paper. Ink outlines define each shape. Short, crisp shadows give buttons depth. The drawings can make people smile while labels tell them exactly what to do.

## Five design decisions

1. **Use one ink.** Give type, borders and illustrations the same near-black color. Start with a 2 px stroke.
2. **Give color a job.** Violet invites action. Pastels separate content. Mint confirms a change alongside a check or a word.
3. **Set a clear reading order.** Use compact headline type, short instructions and generous line spacing. Keep user content prominent.
4. **Illustrate the subject.** Use consistent strokes and flat fills for objects. Keep controls simple.
5. **Match motion to the moment.** A button sinks on press. A check bounces into place. A rare milestone can earn a short scene.

## Palette

| Role | Colors |
| --- | --- |
| Background and type | Paper `#FFFAF0` · Ink `#211E26` |
| Action and progress | Violet `#B19AFE` · Deep violet `#8965EC` |
| Cool surfaces | Lilac `#E2D6FF` · Sky `#C9E6FF` |
| Warm surfaces | Honey `#FFDF91` · Peach `#FFCEAB` · Lemon `#FFF0A7` · Rose `#FFCADD` |
| Success | Mint `#BAF1CD` · Check `#29BE76` · Highlight `#47CD88` |

Set ink text on light fills and white labels on ink buttons. In a dense view, use two or three pastels and leave open space between groups.

## Type and components

| Element | Specification |
| --- | --- |
| Page title | Bricolage Grotesque 800, 34–54 px, line height 1.08, tracking −0.055 em |
| Card title | Bricolage Grotesque 780, 18–22 px, tracking −0.032 em. Use 13–19 px for tight mobile grids |
| Body and actions | DM Sans 500 at 16 px for reading, 750 at 15 px for actions |
| Button | 14 px radius, violet fill, ink shadow offset 3 px on both axes |
| Card | 21 px radius and 3 × 4 px shadow. On mobile use 15 px and 2 × 3 px |
| Dialog | Paper fill, 24 px radius, 5 × 6 px shadow, 430 px maximum width |
| Page | 14 px mobile margins and 10 px gaps. From 761 px, center up to 840 px of content with 16 px gaps |

Give each step one visible primary action. Use thin dividers in lists. Use rounded 20 px symbols for commands and larger drawings for content.

## Illustration

For a 1930s rubber hose cartoon feel, use rounded silhouettes, ivory eyes with cutout pupils, crooked smiles and oversized accessories. Keep outlines confident and slightly uneven. Avoid realistic fur, glossy 3D shading and white sticker borders.

For avatars, isolate the head and test the expression at 32 px. Check ears and whiskers inside a circular crop.

## Motion and voice

- **Press** — Move the control down 2 px in 160 ms. On hover, raise it slightly and extend the shadow.
- **Entrance** — Stagger cards by 27 ms over a 320 ms entrance. Keep content stable during refreshes.
- **Confirmation** — Draw the check in 240 ms and let the stamp settle in 320 ms.
- **Milestone** — Animate something already on the screen. A map unfolds or a stamp lands. With reduced motion, show the result immediately.
- **Voice** — Prefer active verbs. “Stop added!” works for success. “That name is taken. Try a nickname.” gives someone a way forward.

## Adapting the style

| Product | Main element | Interaction | Celebration |
| --- | --- | --- | --- |
| Travel journal | Illustrated stop | Stamp a passport | Unfold the route map |
| Shared recipes | Recipe card | Check off ingredients | Lift the serving lid |
| Habit tracker | Weekly paper chart | Color in a day | Grow a flower |

In a dense tool, focus on paper, ink, typography and one violet accent. Save illustrations for the welcome screen, empty states and milestones.

## Starter prompt

> Design [app] for [audience]. Prioritize [main action] on mobile. Use Playful Ink with cream paper, dark ink, 2 px strokes, crisp offset shadows and a violet accent. Set headings in Bricolage Grotesque 800 and body text in DM Sans 500. Choose two pastel fills and use mint for confirmation. Illustrate [object] with flat color. Animate presses in 160 ms and give [milestone] a short scene. Include a reduced motion state. Check narrow screens, keyboard navigation and meaning without color.

## Avatar prompt

> Draw [number] original [theme] heads in a regular grid of [columns × rows]. Center each complete head with 10% clear padding on a transparent background. Omit text, bodies, visible grid lines and frames. Use retro 2D cartoon shapes, thick ink lines, ivory eyes and flat colors. Vary silhouettes, expressions and gaze direction. Each face should remain recognizable at 32 px.

## Included files

Open [index.html](index.html) locally for colors, typography and interactions. Import [style.css](style.css) with [fonts](fonts/) alongside it to reuse the variables and classes. The Latin font files include their licenses.
