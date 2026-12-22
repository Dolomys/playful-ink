---
name: playful-ink
description: Apply the Playful Ink visual style to a web or mobile interface. Use for Playful Ink art direction, tactile components on cream paper, illustrated icons and retro cartoon avatars.
---

# Playful Ink

Give the interface the feel of a pocket game printed on warm paper. Keep the main action easy to spot. Let drawings and small reactions carry the humor.

## Start with the product

- Follow the current design task. If the user invokes this skill alone and there is no clear target, ask which screen or app to work on.
- Before implementing, inspect existing components, themes and conventions. Preserve flows, data and product vocabulary. For a concept, match the requested level of detail.
- Read the [art direction guide](assets/GUIDE.md) for measurements, voice, motion and prompts. Open the [interactive sample](assets/index.html) locally to see the style in action.
- Identify what people need to notice first, what they do most often and what deserves a celebration. Use quiet lists and occasional illustrations in dense tools. Give portraits and reactions more space in social apps.

## Visual language

- Use paper #FFFAF0 and ink #211E26. Draw 2 px outlines, solid shadows offset by 2–4 px, and corners with a 14–21 px radius. Reserve strong shadows for interactive elements.
- Use violet #B19AFE for primary actions and mint #BAF1CD with a check or explicit text for success. Pick a few flat pastels per screen. Avoid glossy surfaces and decorative gradients.
- Set compact headings in Bricolage Grotesque 800, body text in DM Sans 500 and actions in DM Sans 750. On the web, adapt the [CSS variables and components](assets/style.css) to the existing system. Copy only the assets you use, update URLs and retain the [font licenses](assets/fonts/). The bundled files cover Latin characters. On native platforms use compatible font files and theme tokens.
- Write in the product’s language. Use short labels, playful encouragement and specific recovery steps for errors.

## Illustration and motion

Start from real content. Use simple silhouettes, rounded outlines and flat colors. Favor small, legible symbols and clear labels for common actions.

The [SVG icons](https://dolomys.github.io/playful-ink/#icons) and [WebP avatars](https://dolomys.github.io/playful-ink/#avatars) are optional and independent. Preserve the project’s existing assets and bring in only what helps.

Allow 160 ms for a press and 240–320 ms for confirmation. Animate the object the user touched. Show the final state immediately when reduced motion is enabled.

Check target screen sizes, long labels, keyboard focus, states without color and avatar legibility at 32 px. The shipped app must work independently of this skill’s local folder.
