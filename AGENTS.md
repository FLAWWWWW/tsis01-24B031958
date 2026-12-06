# Agent instructions

## Scope

This repository is the TSIS #01 personal portfolio website of student 24B031958: a static, trilingual (Kazakh `kk`, Russian `ru`, English `en`) website hosted on InfinityFree.

- Agents may edit files in `src/` and `docs/`. Do not touch `submission/` or `submission.json` unless asked.
- Do not add features that are not in `docs/requirements.csv`. Do not add new sections.
- All content about the owner comes from the owner. Never invent facts, achievements, links or contact details.
- Russian is the source of truth for translations. English and Kazakh must be natural translations of the Russian text, not word-for-word copies.
- Never publish a phone number, home address, grades, documents or private photos.

## Commands

- Run locally (no build step): `cd src && python -m http.server 8000`, then open http://localhost:8000
- Find insecure URLs: `grep -rn "http://" src/`
- Find possible secrets: `grep -rniE "password|passwd|token|api[_-]?key|secret" .`
- Release: `git tag v1.0`, `git push origin v1.0`, `git rev-parse v1.0`
- Do not add a bundler, framework or dependency without asking the owner.

## Conventions

- Language buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`. Mobile menu button: `data-testid="menu"`. Never rename or remove these.
- Content blocks use `data-section` with the values: intro, education, subjects, activities, projects, plans, contact, privacy. Never rename or remove them.
- Switching language must update all visible text, aria-labels, alt texts, the page title, the meta description and `<html lang>` (`kk`, `ru`, `en`).
- All visible text lives in `src/translations.js`. No hardcoded text in HTML or JavaScript. Styles live in `styles.css`, logic in `script.js`.
- Every image has alt text. Pages use `<meta charset="utf-8">`, a viewport tag and a meaningful title. No horizontal scrolling at 375 px width.
- Text contrast at least 4.5:1. Respect `prefers-reduced-motion`.
- Only HTTPS assets. Only Google Fonts that contain the Cyrillic and Cyrillic Extended subsets (Kazakh letters ә ғ қ ң ө ұ ү һ і must render without fallback).
- Remove unused code, placeholder text, fabricated claims and unnecessary packages. List every reused font, icon or component in `LICENSES.md`.
- Keep requirement IDs (FR, NFR, US, AC) stable. Write commit messages in English and keep commits small.
- Report what you changed and what you could not verify. Do not claim a visual result you have not seen.

## Acceptance criteria

Full list with IDs in `docs/requirements.csv`.

- AC-01 to AC-03: selecting RU, KZ or EN changes all visible text and sets `<html lang>` to `ru`, `kk` or `en`.
- AC-04: the selected language is kept after a reload.
- AC-05, AC-06: the menu leads to the education and subjects sections, shown in the selected language.
- AC-07: at 375 px width there is no horizontal scrolling and the menu and language buttons are reachable.
- AC-08: the contact section shows only the public Telegram link and email.
- AC-09: the privacy section states that no personal data is collected and only the language choice is saved in the browser.
- AC-10: project links open the itch.io pages in a new tab over HTTPS.
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
