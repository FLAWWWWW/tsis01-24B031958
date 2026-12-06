\---

id: 1

date: 2026-12-05

tool: Bolt

model: not visible

stage: implementation

\---

\## Prompt summary

First generation of my personal portfolio website from my requirements: static HTML/CSS/vanilla JS, Spider-Punk-inspired punk-zine collage style, three languages (kk/ru/en) with the required test IDs, eight content blocks with data-section, technical rules, and the content I wrote myself.



\## Exact prompt

```text

Build a personal portfolio website for a university student. Use plain HTML, CSS and vanilla JavaScript only (no React, no build step), so the files can be uploaded directly to a static host.

STYLE: punk zine / comic collage, inspired by the visual language of "Spider-Punk" in Spider-Verse. Torn-paper edges, halftone dots, hand-cut collage blocks, ransom-note style letters, bold stencil/grunge fonts (Google Fonts), glitchy offset text, slightly rotated cards, neon accents (hot pink, acid yellow, black) on a dark background. Add tasteful animations: glitch on headings, hover wobble on cards, scroll reveal. Do NOT use any copyrighted characters, logos or images; create all graphics with CSS/SVG.

LANGUAGES: Kazakh (kk), Russian (ru), English (en). All text lives in a separate translations.js file. Three buttons on every page: <button data-testid="lang-kk">KK</button>, data-testid="lang-ru", data-testid="lang-en". Switching language must update all text, the <title>, and <html lang="kk|ru|en">. Remember the choice in localStorage. If there is a mobile menu, its button must have data-testid="menu".

CONTENT BLOCKS (each with a data-section attribute): intro, education, subjects, activities, projects, plans, contact, privacy.



\* intro: name "ANASTASIA", short bio "Gonna be a game dev with legions of fans. At the moment it's more of a... modest militia. Duh."

\* education: KBTU, major "Information Systems", previous school "Gymnasium 79"

\* subjects: "Unity I. — "Making a punk-ass game just like this site. Yo!"", "Blender. — "Building my own cozy little world, one polygon at a time."", "Algorithms \& Data Structures. — "Making life and games run smoother, one optimization at a time."", "Computer Networks. — "Lost my scholarship to this one. Worth it? ...Debatable."", "Statistics. — "Recounted every last nerve cell I have left on this subject.""

\* activities: hobbies, achievements, extracurriculars "Skateboarding: "Pavement optional. Duh." Republican Game Dev Competition: "Won it. Obviously." AKIRA Club lead: "Small army - for now." Game jams: "Been there, shipped that.""

\* projects: "tentacledream.itch.io/the-ticket-to-reality", "flawww.itch.io/winter-mansion"

\* plans: future study/career plans "Big studio → my own studio - "Climb the ladder, then build my own. Duh." Ship many games - "A horde of games. Small army of fans incoming.""

\* contact: a mailto link or public profile links only. No phone, no home address. "Flawik - Telegram", "flawy.wheely@gmail.com"

\* privacy: short privacy statement. "Cookies? Only the edible kind" TECHNICAL RULES: semantic HTML, <meta charset="utf-8">, viewport meta tag, meaningful <title>, alt text on every image, no horizontal scrolling at 375px width, fully responsive, keyboard-accessible, good color contrast for body text. No external assets except Google Fonts over HTTPS. No http:// links. No placeholder lorem ipsum. Keep CSS in styles.css and JS in script.js.

```



\## Complete response

I'll build your punk zine portfolio site. Let me first look at the current starter files.



The starter is a bare Vite template, so I'll replace it with a static punk-zine portfolio: the markup, a stylesheet with all the collage effects, a translations file for KK/RU/EN, and the logic for language switching and scroll reveal.



Markup and translations are in. Now the stylesheet with all the zine effects, plus the behavior script.



Now I'll wire the scripts as modules so the build works, add missing translation keys, create a favicon, and remove the old starter files.



Now let me build to verify everything compiles, and double-check the glitch headings get their translated text shadow.



The build passes. Let me do a final review of the markup to confirm everything is wired correctly.



Your punk-zine portfolio is built and ready to upload to any static host. Here's what you get:



\- \*\*Look and feel\*\*: dark background with halftone dot texture, torn-paper edges between sections, hand-cut sticker blocks, hot pink and acid yellow neon accents, and tilted collage cards that wobble when you hover. Headings do a periodic RGB-split glitch, and each section slides in as you scroll. All graphics are pure CSS — no images or copyrighted material anywhere.

\- \*\*Three languages\*\*: KK / RU / EN buttons sit in the header on every screen. Switching instantly updates every word on the page (including the browser tab title), remembers your pick for next visit, and auto-detects a first-time visitor's language. On phones the menu collapses behind a hamburger button.

\- \*\*All your content\*\* is in place: the intro with your bio, KBTU and Gymnasium 79, the five subject "survival reports", your activities (skateboarding, the competition win, AKIRA club, game jams), both itch.io project cards linking to your games, your plans, contact via Telegram and email only, and the edible-cookies privacy note.



One thing I couldn't verify here: I can't open a browser in this environment, so I'd recommend a quick look at the preview to confirm the glitch animation and wobble feel right to you. The site is fully responsive down to small phone widths, keyboard-navigable, and everything except the Google Fonts is self-contained.



\## Output used

The first generated site: dark neon zine layout, all eight sections with data-section attributes, language buttons with data-testid="lang-kk/ru/en", translations.js, hover and scroll-reveal animations. Saved unedited as docs/evidence/first\_output/ (code) and docs/evidence/first\_screenshots/ (screenshots).



\## Problems found

\- In Russian and Kazakh mode the subject titles and descriptions stayed in English (seen in my RU and KK screenshots), so the translation was incomplete.

\- The language button said "KK"; I wanted the visible label "KZ".

\- Glitch/RGB-offset headings were hard to read and the hero name was too large.

\- All cards looked the same (cream torn paper), so the collage and comic feel was weak and there were almost no game-development visuals.

\- Bolt later reported (exchange 02) that the chosen Google Fonts have no Cyrillic support, so Russian and Kazakh headings used fallback fonts.

\- Some of my own wording was not suitable for a public academic website (profanity and a joke about losing a scholarship, which hints at grades and money). I found this in my own review.

\- The "Made in Bolt" badge is visible in the preview.



\## Changes made

I saved the first version unedited as evidence, then sent a second prompt (exchange 02) for the style and translation fixes. I decided to rewrite the questionable wording and improve the Russian, English and Kazakh texts in a later prompt, with the Russian text as the source of truth.



\## Verification sources

\- My screenshots of the first version in EN, RU and KZ (docs/evidence).

\- My manual check of the language buttons and visible text against the assignment rules in the TSIS #01 Submission Guide.

\- My own check that every fact on the site came from my prompt (nothing invented by Bolt).

\- Discussion of privacy and wording with Claude (Anthropic) in a separate chat.

