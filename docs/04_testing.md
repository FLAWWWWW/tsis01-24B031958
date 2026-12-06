# Testing, security and quality

The test list is in `docs/tests.csv` (17 tests; every acceptance criterion AC-01 to AC-10 is covered at least once). Evidence (screenshots) goes in `docs/evidence/`. Results are copied into the traceability table of the report.

## Automated checks

Run on the deployed public URL after the final upload.

| Check | Tool | What it covers | Result |
| --- | --- | --- | --- |
| Accessibility, performance, best practices, SEO | Lighthouse (Chrome DevTools), mobile mode | NFR-03, NFR-06 | [TO FILL AFTER TESTING: scores and evidence file] |
| HTML validity | W3C HTML validator (validator.w3.org) | Semantic HTML, charset, lang | [TO FILL AFTER TESTING] |
| Insecure URLs | `grep -rn "http://" src/` | NFR-05 | [TO FILL AFTER TESTING] |
| Possible secrets | `grep -rniE "password|passwd|token|api[_-]?key|secret" .` | NFR-05 | [TO FILL AFTER TESTING] |
| Links | Manual click-through of every link on the public URL | AC-10, NFR-05 | [TO FILL AFTER TESTING] |

## Manual user testing

- Tester: [TO FILL: name of the other person]
- Date: [TO FILL]
- Device and browser: [TO FILL]
- Tasks given: switch to Kazakh and read the education block; find the subjects; open one project link; use the site on a phone; find how to contact the owner.
- Observations, problems and comments: [TO FILL AFTER THE SESSION]

## Defects and corrections

| ID | Defect | Found | Version | Correction | Status |
| --- | --- | --- | --- | --- | --- |
| D-01 | Subject titles and descriptions stayed in English in RU and KZ mode | 2026-12-05 | Bolt v1 | Bolt prompt, exchange 02 | Fixed in later versions; to be re-checked in T-01 to T-03 |
| D-02 | Cards almost invisible (dark text on dark background); Bolt later found an invalid card-variant class in the script | 2026-12-05 | Bolt v2 | Bolt prompt, exchange 03 | Fixed (cards readable in the third-version screenshots); to be re-checked in T-13 |
| D-03 | Stamps, bursts and subject text shown in Russian while English was selected | 2026-12-05 | Bolt v2 | Bolt prompt, exchange 03 | Fixed for English (third-version screenshots); to be re-checked in all languages in T-01 to T-03 |
| D-04 | Some cards lag when scrolling | 2026-12-05 | Bolt v3 | Bolt prompt, exchange 04 (remove heavy effects) | Open; to be re-checked in T-15 |
| D-05 | Top-left button labelled "A!" is not a clear "back to top" control | 2026-12-05 | Bolt v3 | Bolt prompt, exchange 04 | Open |
| D-06 | Scholarship joke and rude wording unsuitable for a public site | 2026-12-05 | Bolt v1 to v3 | Bolt prompt, exchange 05 | Open |

New defects found during the final tests are added here with the correction and the date.

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the site must be opened through the HTTPS version of the InfinityFree subdomain, with no `http://` assets (T-11, T-17). [TO FILL AFTER TESTING: confirm what you saw]
- **Input validation:** the site has no forms and no user input. The only stored value is the language code in `localStorage`, which is checked against `kk`, `ru`, `en` before use. [TO FILL AFTER CHECKING `script.js`]
- **Secrets:** no passwords, tokens, API keys or FTP credentials are in the repository or its history; checked with the secret search above and by reviewing each commit before pushing.
- **Authentication:** none (`has_auth` is `false`); there is no protected area and no private content on the site.
- **Failure handling:** with `localStorage` blocked the site still works in the default language (T-16). [TO FILL AFTER TESTING]
- **Backup:** the full source is in the public GitHub repository with a `v1.0` tag, and I keep a local copy of the repository folder.
