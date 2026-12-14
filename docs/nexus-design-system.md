# The Nexus Initiative

Htet Eaindray Kyaw @ Erry leads two complementary research projects. Project 01, [Cotton Nexus](https://hteteaindraykyaw296.github.io/Inle-Cotton-/), studies process science and engineering. Project 02, Nexus Economics, examines costs, demand, investment and operational feasibility for weavers and small enterprises.

## Source of truth

Use the [Cotton Nexus source at e2ff6bd](https://github.com/hteteaindraykyaw296/Inle-Cotton-/tree/e2ff6bdc270c4a44e84eef91c472b2aacdb09b2e/src) and check the rendered cascade. The later research and portfolio rules refine style.css. Economics carries the resolved tokens and font faces in [theme.css](../src/styles/theme.css) and components in [global.css](../src/styles/global.css). Change tokens there first. The shared emblem comes from Cotton Nexus src/brand/emblem.webp. Preserve its original colours and proportions, using the same top-aligned crop in the header.

Aim for roughly four fifths shared design. Keep the identity, layout scale, interaction patterns, labels and data typography stable across projects. Let subject matter shape the remaining fifth. Cotton Nexus leads with a scientific question and illustration. Economics uses a charcoal headline with a crimson italic ending, a working weaver, plain-language calculator entry points and alternating photographic sections.

## Colour and contrast

| Token | Value | Purpose |
| --- | --- | --- |
| --ivory | #faf8f3 | Warm page background |
| --surface | #ffffff | Header, controls and panels |
| --ink | #242424 | Text, financial results and footer |
| --grey | #535c64 | Supporting text, baseline and axes |
| --line | #dedbd3 | Dividers and chart grid |
| --crimson | #861b32 | Wordmark, actions, intervention and danger |
| --wine | #641426 | Emphasis and warnings |
| --hover | #761326 | Primary action hover |
| --teal | #246a68 | Research labels, complementary series, success and progress |
| --gold | #d9a441 | Short rules and focus on charcoal |
| --focus | #116867 | Keyboard focus on light surfaces |

Cotton Nexus provides the palette. Economics maps its own semantic roles to those colours. No fallback palette is required. Use neutral panels for metrics. Show a written assessment beside figures. Never rely on colour alone.

Normal text needs 4.5 to 1 contrast, large text and essential non-text details 3 to 1. Measured on ivory, ink reaches 14.63, grey 6.42, crimson 8.93 and teal 5.93. White on crimson reaches 9.47. Gold is decorative on light backgrounds. Use a 3px visible focus outline with 4px offset and preserve skip navigation, Escape dismissal and reduced motion.

## Type, layout and controls

- Use local Cormorant Garamond 700 for titles, with −0.018em tracking and 1.15 line height. The opening headline scales from 40 to 70px at 4.45vw on desktop. Use the title, section and subhead variables for other headings.
- Use Source Sans 3 at 16–18px with 1.68 line height for body copy. Use IBM Plex Mono for compact uppercase research labels and quantities. Use tabular figures. Noto Sans Myanmar needs normal tracking, generous line height and room for wrapping.
- Centre content at 91% width up to 1320px. Allow 32–70px around the opening, 20px grid gaps and 24px panel padding. Use thin rules, white panels and 3px corners. Stack editorial columns at 820px.
- Use a sticky white 80px desktop header with the 62 × 44px emblem, 19px uppercase wordmark and 15px navigation. Keep the project identifier near the opening title. Group research links in a keyboard-accessible menu. Keep language and currency reachable when the navigation collapses below 1100px. Link both projects by number and name in the project section and repeat the companion link in the charcoal footer.
- Use a crimson primary button with white type, 11px × 16px padding, 3px corners and at least 44px height. Secondary controls use a crimson outline. Use simple stroke icons with text labels. Keep form units visible, controls labelled and errors specific. Use crimson range controls and teal progress for guided steps.

## Research and charts

Keep chart styling in the shared plot component and theme variables. Compare grey baseline with crimson intervention. Use teal for secondary series and reference marks where needed. Use the line token for gridlines, charcoal for zero, compact mono ticks and a white tooltip. Show legends or direct labels, units and a readable summary. Use the shared currency formatter with the selected rate and retain physical units. Round for display only.

Show evidence codes with their meaning in the register, using the small status treatment. E1 identifies empirical evidence, E2 secondary context, E3 illustrative assumptions or hypothetical economic inputs, E4 calculations and E5 proposals. Preserve sources, dates and applicability limits. Keep inputs distinct from findings. Print the research brief and management decision on separate A4 pages with evidence labels, assumptions and references intact.

## Documentary practice and release checks

Use verified photographs of real work with reuse rights. Record the creator, source, licence and modifications in the photo register. Keep attribution and licence links visible in captions. Preserve original colours and meaningful alternative text. Use source links or permitted embeds for videos without still-image rights.

Compare both homepages at the same width. Check keyboard navigation, 320px screens, English and Burmese, 200% zoom, mobile menus, charts, print pagination and photo links. Run the numerical tests and production build. Check both calculator modes, all currencies and export round trips before publishing.
