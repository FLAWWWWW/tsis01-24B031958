# TSIS #01 personal website

A trilingual (Kazakh, Russian, English) personal portfolio website, built through a documented vibe-coding workflow for the Software Engineering course (TSIS #01). Visual style: punk-zine / comic collage inspired by Spider-Punk, with all graphics made in CSS and SVG.

## Student

* Student ID: 24B031958
* Full name: Anastasia Orlova
* Group: Thu, 14 - 17
* Vibe-coding platform: Bolt

## Links

* Public website (HTTPS): https://student-portfolio.free.nf/
* GitHub repository: https://github.com/FLAWWWWW/tsis01-24B031958
* Bolt project: https://bolt.new/p/73484153
* Release tag: `v1.0`

## Scope

In scope:

* A static website (HTML, CSS, vanilla JavaScript) with eight content blocks: intro, education, subjects, activities, projects, plans, contact, privacy.
* Three languages (`kk`, `ru`, `en`) with language buttons, `<html lang>` updates and all text in `translations.js`.
* Responsive layout for desktop and mobile, hosted on InfinityFree with a free subdomain over HTTPS.

Out of scope: login or authentication, backend or database, forms, analytics, custom domain, paid services. No phone number, home address, grades, documents or private photos are published.

## How to run

Locally (no build step):

```
cd src
python -m http.server 8000
```

Then open http://localhost:8000 in a browser. Opening `src/index.html` directly also works.

Deployment: upload the contents of `src/` to the `htdocs` folder of the InfinityFree account (File Manager or FTP) and open the HTTPS version of the subdomain.

Release:

```
git tag v1.0
git push origin v1.0
git rev-parse v1.0
```

The last command prints the 40-character commit SHA that goes into the submission form.

Checks: the manual and automated tests are listed in `docs/tests.csv` and described in `docs/04\\\_testing.md`.

## Acceptance criteria

Full list with IDs in `docs/requirements.csv`. Summary:

* AC-01 to AC-03: selecting RU, KZ or EN changes all visible text and sets `<html lang>` to `ru`, `kk` or `en`.
* AC-04: the selected language is kept after a reload.
* AC-05, AC-06: the menu leads to the education and subjects sections, shown in the selected language.
* AC-07: at 375 px width there is no horizontal scrolling and the menu and language buttons are reachable.
* AC-08: the contact section shows only the public Telegram link and email.
* AC-09: the privacy section states that no personal data is collected and only the language choice is saved in the browser.
* AC-10: project links open the itch.io pages in a new tab over HTTPS.

## Conventions

* Language buttons use `data-testid="lang-kk"`, `lang-ru`, `lang-en`; the mobile menu button uses `data-testid="menu"`.
* Content blocks use `data-section` with the values intro, education, subjects, activities, projects, plans, contact, privacy.
* All visible text, page titles, meta descriptions, aria-labels and alt texts live in `translations.js`; styles in `styles.css`; logic in `script.js`.
* Files are UTF-8, pages declare `<meta charset="utf-8">` and a viewport tag, and every image has alt text.
* Only HTTPS assets; no secrets, passwords or tokens in the repository or its history.
* Documentation, commit messages and AI exchange files are written in English. Commits are small and meaningful.
* Requirement IDs (FR, NFR, US, AC) stay stable across documents and tests.
* Every reused font, icon or component is listed in `LICENSES.md`.
* AI use is recorded honestly in `ai/exchange-NN.md`. Bolt generated and revised the site; Claude (Anthropic) was used for planning, documentation and review.

## Repository map

```
tsis01-24B031958/
  README.md          this file
  AGENTS.md          instructions for AI coding assistants
  LICENSES.md        source, owner and license of every reused item
  submission.json    submission data for the course
  src/               website files, as uploaded to htdocs
  docs/              requirements, privacy, design, testing, AI review,
                     deployment, reflection, checkpoints, requirements.csv,
                     tests.csv, diagrams/ and evidence/
  ai/                exchange-01.md ... (AI prompts, responses and evaluation)
  submission/        01\\\_Report.pdf, 02\\\_Source.txt, 03\\\_AI\\\_Evidence.pdf,
                     04\\\_Demo.txt, 05\\\_presentation.pptx
```

