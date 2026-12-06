# Project memory

## Product intent & audience

- Personal portfolio website for a university student (name: Анастасия / Anastasia), game-dev aspirant; badge "Портфолио".
- Single-page static site, deployable to any static host; audience includes recruiters, peers, game community (itch.io visitors).

## Brand personality & voice

- Punk zine evolving into comic-book-page style; Spider-Punk–inspired energy (no copyrighted characters/logos).
- Voice: playful, self-ironic humor with confidence; "Очевидно."-style running gag. No rude words.
- Content is fully copy-controlled: only text from the approved RU source (and its EN/KK translations) may appear; stamps/bursts limited to Принято / Баг починен / Бум! / Новый уровень! (translated per language). No invented taglines, subtitles, captions, or "survival report" lines; decorative fake newspaper text must be neutral (no claims).

## Visual design & UX direction

- Palette: deep violet/indigo gradient background (#1E1440 → #3B2A7A) with lighter purple (#6A4BC4) glow; accents hot magenta (#FF1F8E) and electric yellow (#F4F000); paper newsprint #EDE6D6; ink black #0D0B12. Lime (#7DFF3A) restricted to focus outlines and hover text; header divider is a single thin magenta line.
- Comic-panel look: cards as panels with 4px black borders, slanted clip-path corners, halftone shading, hard offset black shadows, thin speed-lines, slight rotations. Caption boxes (charcoal, cream text, top-left), speech-bubble quotes, max one action burst per section; one lightning shard behind alternating sections + large slanted purple panel behind hero.
- Decluttered: no small game-dev stickers, striped photo placeholders, tape, staples, scribbles, or speckles.
- Section titles: ransom-note cut-out letter chips in muted palette — cream #E8E0CC, charcoal #2A2438 with cream letters, dusty rose #D69AB4, mustard #D4B24A, faded teal #6FA3B0 (all pairs ≥4.5:1). Three typefaces mixed per title.
- Fonts (Google Fonts, Cyrillic + Cyrillic Extended, verified for ә ғ қ ң ө ұ ү һ і): Playfair Display, Oswald, Roboto Slab for titles; Rubik, IBM Plex Mono, Neucha for supporting text. Pink heading shadow is a painted layer, not blur.
- Readability (hard rule): light paper cards with near-black text or black bg with white text; body contrast ≥4.5:1; card variants forced light (a dynamic-class bug was fixed).
- Performance (hard rule): no backdrop-filter/blur/drop-shadow, no large box-shadow/filter animations, no `will-change`; animate only transform/opacity; single IntersectionObserver that unobserves after reveal; hero name kept small.
- Scroll-reveal failsafe: base CSS fully visible; hidden state only via script with force-reveal timer.
- Kept: hover lift/wobble (transform-only), `prefers-reduced-motion` support, no horizontal scroll at 375px.

## Decisions, constraints & rationale

- Plain HTML/CSS/vanilla JS within the Vite starter as ES modules (`translations.js`, `script.js`, `styles.css`); statically deployable; favicon added.
- i18n: kk/ru/en, all strings in `translations.js`. Russian text is the source of truth; EN and KK are natural translations of it (meaning/tone, not word-for-word). Language button label "KZ" with `data-testid="lang-kk"`; dynamic `<html lang>`; menu button `data-testid="menu"`; switching updates text, `<title>`, meta description, `<html lang>`; persisted in localStorage with first-visit browser auto-detection.
- Language-sync rule (hard requirement): everything renders from `translations.js` on first paint and re-renders on switch; no hardcoded copy in HTML/JS — including `<title>`, meta descriptions, alt texts, aria-labels, and Top-link text.
- Storage safety (hard requirement): localStorage reads/writes wrapped in try/catch; saved language accepted only if kk/ru/en, otherwise English fallback.
- Link safety (hard requirement): all external links use https, `target="_blank"`, `rel="noopener noreferrer"`. Project links: tentacledream.itch.io/the-ticket-to-reality and flawww.itch.io/winter-mansion, with game names ( untranslated) as link labels.
- Top-left mark is a back-to-top link (arrow icon, translated text/aria-label, scrolls to header anchor).
- Content sections with `data-section` attributes: intro, education, subjects, activities, projects, plans, contact, privacy. Education: КБТУ «Информационные системы», Гимназия №79. Contact is Telegram (Flawik) + email only; privacy line: cookies joke + no personal data, only chosen language stored.
- Terminology consistency per language: same term for the same concept; KK uses natural modern literary Kazakh with correct letters, no Russian leftovers except names/established terms (Unity, Blender, Telegram, itch.io).
- Locked per repeated revision requests: HTML structure, `data-section` blocks, data-testids, KZ label, `translations.js` keys, existing text wording, violet palette, light paper cards, Cyrillic/Kazakh-capable fonts. No new sections.
- Constraints: semantic HTML, utf-8 + viewport meta, alt text, keyboard accessibility, Google Fonts only external asset, no `http://` links, no lorem ipsum.

## Open questions & assumptions

- Awaiting user preview: new copy in KZ/RU/EN, decluttered feel, stamp/burst wording, project-name link labels.
- First-visit language auto-detection assumed acceptable alongside localStorage persistence.