Build a personal portfolio website for a university student. Use plain HTML, CSS and vanilla JavaScript only (no React, no build step), so the files can be uploaded directly to a static host.

STYLE: punk zine / comic collage, inspired by the visual language of "Spider-Punk" in Spider-Verse. Torn-paper edges, halftone dots, hand-cut collage blocks, ransom-note style letters, bold stencil/grunge fonts (Google Fonts), glitchy offset text, slightly rotated cards, neon accents (hot pink, acid yellow, black) on a dark background. Add tasteful animations: glitch on headings, hover wobble on cards, scroll reveal. Do NOT use any copyrighted characters, logos or images; create all graphics with CSS/SVG.

LANGUAGES: Kazakh (kk), Russian (ru), English (en). All text lives in a separate translations.js file. Three buttons on every page: <button data-testid="lang-kk">KK</button>, data-testid="lang-ru", data-testid="lang-en". Switching language must update all text, the <title>, and <html lang="kk|ru|en">. Remember the choice in localStorage. If there is a mobile menu, its button must have data-testid="menu".

CONTENT BLOCKS (each with a data-section attribute): intro, education, subjects, activities, projects, plans, contact, privacy.

- intro: name "ANASTASIA", short bio "Gonna be a game dev with legions of fans. At the moment it's more of a... modest militia. Duh."

- education: KBTU, major "Information Systems", previous school "Gymnasium 79"

- subjects: "Unity I. — "Making a punk-ass game just like this site. Yo!"", "Blender. — "Building my own cozy little world, one polygon at a time."", "Algorithms & Data Structures. — "Making life and games run smoother, one optimization at a time."", "Computer Networks. — "Lost my scholarship to this one. Worth it? ...Debatable."", "Statistics. — "Recounted every last nerve cell I have left on this subject.""

- activities: hobbies, achievements, extracurriculars "Skateboarding: "Pavement optional. Duh."

Republican Game Dev Competition: "Won it. Obviously."

AKIRA Club lead: "Small army - for now."

Game jams: "Been there, shipped that.""

- projects: "tentacledream.itch.io/the-ticket-to-reality", "flawww.itch.io/winter-mansion"

- plans: future study/career plans "Big studio → my own studio - "Climb the ladder, then build my own. Duh."

Ship many games - "A horde of games. Small army of fans incoming.""

- contact: a mailto link or public profile links only. No phone, no home address. "Flawik - Telegram", "flawy.wheely@gmail.com"

- privacy: short privacy statement. "Cookies? Only the edible kind"

TECHNICAL RULES: semantic HTML, <meta charset="utf-8">, viewport meta tag, meaningful <title>, alt text on every image, no horizontal scrolling at 375px width, fully responsive, keyboard-accessible, good color contrast for body text. No external assets except Google Fonts over HTTPS. No http:// links. No placeholder lorem ipsum. Keep CSS in styles.css and JS in script.js.