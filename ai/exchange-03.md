---
id: 3
date: 2026-12-05
tool: Bolt
model: not visible
stage: debugging
---
## Prompt summary
Fix-forward revision after the second version: fix unreadable cards and inconsistent language switching, move to a violet Spider-Punk-inspired palette, and give the collage style more structure, while keeping the new fonts, the ransom-note headings and the newspaper-clipping cards.

## Exact prompt
```text
Fix-forward revision of the current site. Keep all HTML structure, data-section blocks, data-testid attributes, the KZ label and translations.js keys exactly as they are. KEEP from the last version: the new Cyrillic/Kazakh-capable fonts, the ransom-note letter headings, and the newspaper-clipping cards. Do not add new sections.

FIX 1 - READABILITY: in the Subjects section (and anywhere else) the cards are almost invisible: dark text on a dark background, or stuck in a hidden reveal state. Every card must have a light paper background (newsprint off-white #EDE6D6, white, or pale yellow) with near-black text, or a black background with white text. Body text contrast at least 4.5:1. Scroll-reveal must always end in a fully visible state, and cards must stay visible even if the animation fails.

FIX 2 - LANGUAGE SYNC: with English selected, stamps, comic bursts and subject card text appeared in Russian. Every element, including stamps, bursts, signs, badges, aria-labels and dynamically created elements (such as ransom letters), must be rendered from translations.js on first load (using the saved language) and re-rendered whenever the language changes. No hardcoded text in HTML or JS.

CHANGE 3 - PALETTE (inspired by the Spider-Punk art style; do not copy any character, logo or image):
* background: deep violet/indigo (#1E1440 to #3B2A7A) with lighter purple (#6A4BC4) shapes
* main accents: hot magenta (#FF1F8E), electric yellow (#F4F000), lime green (#7DFF3A) as thick outlines/glow; teal (#2B8FA8) and cyan (#3FD0E0) as secondary
* paper: newsprint off-white (#EDE6D6); ink black (#0D0B12)
Replace the current near-black + pink look with this palette.

CHANGE 4 - COLLAGE STYLE: layered torn newsprint scraps with tiny fake text and halftone dots; jagged lightning-bolt / shard shapes (CSS clip-path or SVG) in black, white and pink behind sections; thick yellow or lime outlines around key cards and stickers; scribbled black ink lines and paint-speckle dots; subtle paper-grain noise; section headings as black torn-paper blocks with white letters and a pink offset shadow (ransom letters stay). Vary card size, rotation and paper type. Keep the game-dev stickers (heart, gamepad, sword, coins, cube, bug) and recolor them with the new palette.

CHECKS: no horizontal scroll at 375 px; prefers-reduced-motion still respected; all text readable in KZ, RU and EN; hero name keeps the current small size; no http:// assets. Reply with a short list of what changed.
```

## Complete response
```text
Two real bugs to fix forward: the dynamically created cards got no paper variant (a name-concatenation bug in the script made the variant lookup return nothing, so cards rendered with dark text on the raw dark background), and I'll make the first paint fully translation-driven with a failsafe for the reveal animation. Then the palette and collage overhaul. Starting with the markup.

Now the script — fixing the variant bug, hardening the reveal fallback, and adding the missing translated strings.

Now the stylesheet rewrite with the new violet/magenta palette, black torn-paper heading blocks, shard shapes, and guaranteed-visible cards.

Old palette colors are fully gone. Remaining inline text is just language-neutral fallbacks that get overwritten on first render — that's correct behavior. Now the build.

Done — build passes. What changed:

**Fix 1 — readability**
- Root cause found: dynamically created cards were getting an invalid variant class (a name-mixing bug), so they rendered with dark text straight on the dark background. All card styles now explicitly force light paper backgrounds with near-black text — every variant (polaroid, notebook, sticky, newsprint, bubble) is #EDE6D6-range paper with #16131C text, well above 4.5:1.
- Scroll-reveal restructured: the stylesheet's base state is now fully visible; the script briefly applies a hidden state only when the observer is actually running, plus a failsafe timer that force-reveals everything after load. If JavaScript or the animation fails, cards simply stay visible.

**Fix 2 — language sync**
- The bug: template cards were stamped/bursted only at build time in one language, and stamps in static HTML kept hardcoded text. Now every card, stamp, burst, sign, badge, and aria-label re-renders from the saved language on first paint and on every switch; HTML contains no hardcoded copy (only neutral fallbacks that are overwritten before you can see them).

**Change 3 — palette**
- Background is now the deep violet-to-indigo gradient (#1E1440 → #3B2A7A) with lighter purple (#6A4BC4) glow shapes; accents are hot magenta, electric yellow, and lime, with teal/cyan secondaries; paper is newsprint #EDE6D6 over ink black. All traces of the old pink/yellow/black are gone.

**Change 4 — collage style**
- Section headings now sit on black torn-paper blocks with white letters and a pink offset shadow (ransom letters kept); jagged lightning-shard SVGs sit behind sections in magenta/purple/lime/cyan; cards got yellow and lime offset outlines, scribbled magenta ink underlines, halftone newsprint with fake column rules, and varied tilts. Game-dev stickers all recolored to the new palette.

Checks: hero name unchanged in size, no `http://` assets, reduced-motion fully respected, structure and testids untouched. As before, I can't open a browser here — worth a quick preview pass, especially the Subjects section in KZ and RU.
```

## Output used
- The fix for the unreadable cards (all cards now on light paper with dark text) and the failsafe for the scroll-reveal.
- Language fix: stamps, bursts, signs and labels are now rendered from translations.js on first load and on every switch.
- The new violet, magenta and yellow palette.

## Problems found
- Too many small decorations, especially the game-development stickers (heart, sword, coins, gamepad, cursor, GAME OVER sign); the result looks cluttered and I want a more comic-book style instead.
- The striped "photo" placeholders with pink and cyan circles on the Blender and KBTU cards look meaningless.
- The logo button at the top left says "A!", which is not a clear label for "back to top".
- A green stripe under the header is not wanted.
- Section titles are not in the muted, stylized cut-out newspaper-letter look I want.
- Some cards lag when scrolling (details sent separately).
- The "Computer networks" title on the sticky note is lowercase and in a different font from the other cards.
- My own wording is still unsuitable for a public academic site (the scholarship joke and rude words); this is handled in a separate wording and translation prompt.
- Bolt again said it cannot open a browser, so all visual claims were unverified until I checked the screenshots myself.

## Changes made
I planned a follow-up prompt (exchange 04) to reduce clutter, move to a comic-panel style, rename the top-left button, remove the green line, restyle the titles and reduce lag. The translation and wording prompt moves to exchange 05.

## Verification sources
- My screenshots of the third version (docs/evidence/third_screenshots/).
- My own visual check against my Spider-Punk style references (not included in the repository for copyright reasons).
- Bolt's statement that it could not check the result in a browser.
