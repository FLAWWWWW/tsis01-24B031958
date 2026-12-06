# Requirements baseline

Project: personal portfolio website for TSIS #01 (Software Engineering). Student ID: 24B031958. Baseline date: 2026-12-05.

The IDs (FR, NFR, US, AC) are defined in `requirements.csv`, which is the working source. This file explains the context behind them.

Totals: 13 functional requirements (FR-01 to FR-13), 8 non-functional requirements (NFR-01 to NFR-08), 6 user stories (US-01 to US-06), 10 acceptance criteria (AC-01 to AC-10), 2 iterations.

## Target audience

- Primary: classmates and teachers who read and assess the project.
- Secondary: game studios, game-development community members and recruiters who want a quick view of my education, skills and projects.
- Visitors read Kazakh, Russian or English, and use both phones and desktop computers.

## User goals

| Goal | Story |
|---|---|
| Read the site in my own language | US-01 |
| Keep my language choice when I come back | US-02 |
| Find the education and subjects quickly | US-03 |
| Use the site comfortably on a phone | US-04 |
| Contact the owner without private data being exposed | US-05 |
| Open the game projects safely | US-06 |

## Scope

In scope:

- A static website (HTML, CSS and vanilla JavaScript) with eight content blocks: intro, education, subjects, activities, projects, plans, contact, privacy.
- Three languages (Kazakh, Russian, English) with language buttons, `<html lang>` updates and all text in `translations.js`.
- A responsive layout for desktop and mobile, in a punk-zine / collage style inspired by Spider-Punk (all graphics made with CSS and SVG).
- Public hosting on InfinityFree with a free subdomain over HTTPS.
- A public GitHub repository with documentation, tests, AI exchanges and a `v1.0` tag.

## Constraints

- Deadline: 2026-12-06, 23:59 (UTC+5). Work is individual.
- Free tools only: free Bolt tokens, InfinityFree free hosting and free subdomain. No paid hosting, domain or subscription.
- Static files only (no backend), so the site can be uploaded to `htdocs`.
- Every fact on the site must be true and comfortable for me to publish.
- All AI use must be recorded honestly in `ai/` and in the report.
- The repository is public, so it must contain no passwords, keys, tokens or private data, including in the commit history.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| RK-01 | AI-generated Kazakh or Russian text is wrong or unnatural | High | High | Russian text is the source of truth; I review translations myself and check every section in all three languages |
| RK-02 | Bolt ignores instructions (language sync, readability, style) | Medium | High | Screenshots after every generation, tests, targeted fix prompts, every exchange recorded in `ai/` |
| RK-03 | Oversharing or unsuitable wording on a public site | Medium | High | Privacy classification in `02_content_privacy.md`; remove references to grades and money; soften rude wording |
| RK-04 | Free hosting outage or limits | Medium | High | Deploy early, test the public URL after upload, keep the source in GitHub, note limitations in `06_deployment.md` |
| RK-05 | Very little time before the deadline | High | High | Work in priority order from the backlog, commit regularly |
| RK-06 | Credentials or secrets end up in the repository | Low | High | Never commit FTP or hosting passwords; review each commit before pushing |
| RK-07 | Copyright problems with images, fonts or icons | Medium | Medium | Use only CSS/SVG graphics and open-license Google Fonts; list everything in `LICENSES.md` |

## Exclusions

- No login or authentication, no backend, no database.
- No forms, comments or user-generated content.
- No analytics, tracking or cookies (only the language choice in the browser's localStorage).
- No phone number, home address, grades, documents or private photos.
- No photos or personal details of other people.
- No custom domain and no paid services.
- No languages other than Kazakh, Russian and English.

## Backlog and iterations

Prioritized backlog:

| Order | Item | Requirements | Priority | Iteration |
|---|---|---|---|---|
| 1 | Language switching on every page, html lang, remembered choice | FR-01, FR-02, FR-03, US-01, US-02 | High | 1 |
| 2 | Content sections: intro, education, subjects, activities, plans | FR-04, FR-05, FR-06, FR-07, FR-09, US-03 | High | 1 |
| 3 | Contact, privacy statement, no private data | FR-10, FR-11, NFR-04, US-05 | High | 1 |
| 4 | Navigation and responsive layout | FR-12, NFR-01, NFR-02, US-04 | High | 1 |
| 5 | HTTPS, external links, no secrets | NFR-05, FR-08, US-06 | High | 1 |
| 6 | Maintainable file structure and documentation | NFR-07 | Medium | 1 |
| 7 | Translated decorative elements and labels | FR-13 | High | 2 |
| 8 | Accessibility (contrast, keyboard, reduced motion) | NFR-03 | High | 2 |
| 9 | Performance and browser compatibility | NFR-06, NFR-08 | Medium | 2 |

### Iteration 1 (2026-12-05)

Goal: write the requirements baseline, generate the first version with Bolt from those requirements (`ai/exchange-01.md`) and review it.

Review findings that shaped iteration 2: some text stayed in English in Russian and Kazakh mode, headings were hard to read, all cards looked the same, and some of my own wording was unsuitable for a public academic site.

### Iteration 2 (2026-12-05 to 2026-12-06)

Goal: fix the findings from iteration 1.

Changes to the requirements:

- Added FR-13 (decorative elements and labels follow the selected language), after a Bolt revision showed Russian stamps and subject text while English was selected.
- Made NFR-03 stricter (contrast at least 4.5:1, reduced motion), after cards in a later Bolt revision became unreadable.
- Added NFR-06 (performance) and NFR-08 (browser compatibility) so they can be tested on the deployed site.
- Updated AC-09 so the privacy statement mentions that only the language choice is stored in the browser.

The Bolt prompts for these fixes are in `ai/exchange-02.md` and later exchanges; test results are in `04_testing.md`.

### Changes after teacher supervision checkpoints

No teacher checkpoint had taken place when this baseline was written; the changes above come from my own review of the Bolt versions. Checkpoints are recorded in `08_checkpoints.md`.
