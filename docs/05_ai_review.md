# \# AI workflow and agentic review

# 

# \## Context given to the agent

# 

# The main implementation tool was Bolt (vibe-coding platform). It received the initial project prompt (`docs/evidence/initial\_prompt.md`), which described the website requirements, visual style, content, three languages and technical restrictions.

# 

# During later iterations, Bolt was given more specific instructions to correct problems found in previous versions. The prompts included:

# 

# \- The original website requirements and content structure.

# \- The requirement to use Kazakh, Russian and English.

# \- The visual direction: punk-zine and comic-book style, with CSS/SVG graphics.

# \- The requirement to keep all visible text in `translations.js`.

# \- Privacy restrictions: no phone number, home address, grades or private documents.

# \- Technical requirements for responsive design, accessibility, performance and safe external links.

# \- Screenshots and descriptions of visual problems found during manual reviews.

# 

# Claude (Anthropic) was also used for planning, documentation and reviewing the project workflow.

# 

# \## Review findings

# 

# | ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |

# | --- | --- | --- | --- | --- |

# | R-01 | Use separate translation data for Kazakh, Russian and English instead of hardcoding text in the HTML | Accepted | This makes language switching easier and keeps the content in one place | `src/translations.js`, `src/script.js`, FR-01 to FR-03 |

# | R-02 | Improve the contrast and readability of cards and section headings | Accepted | Some early versions had dark text on dark backgrounds and headings were difficult to read | `ai/exchange-02.md`, `ai/exchange-03.md`, third-version screenshots |

# | R-03 | Remove unnecessary decorative elements and heavy visual effects | Accepted | The earlier design was too cluttered and some cards lagged while scrolling | `ai/exchange-04.md`, fourth-version screenshots |

# | R-04 | Remove invented taglines, subtitles and unsuitable jokes | Accepted | The website should contain only approved personal information and wording suitable for a public academic portfolio | `ai/exchange-05.md`, fifth-version screenshots |

# | R-05 | Make language storage safer and use HTTPS links with `rel="noopener noreferrer"` | Accepted | Invalid saved language values or blocked browser storage should not break the website; external links should be safer | `ai/exchange-05.md`, T-10 and T-16 |

# | R-06 | Add a fallback to English when a translation key is missing and render cards independently | Accepted | One missing translation or one failed card should not prevent the rest of the page from rendering | `ai/exchange-06.md`, Bolt implementation response |

# | R-07 | Verify every language and all card content in a browser after implementation | Accepted as a required manual check | A successful code change does not prove that every visible element is translated correctly | `docs/tests.csv`, T-01 to T-04 |

# 

# \## Human review and decisions

# 

# I did not accept every result from Bolt automatically. I compared the generated versions with my original Russian text, checked screenshots and identified problems that needed additional prompts.

# 

# For example, Bolt reported that all translations were updated in exchange 05, but my screenshots showed that subject titles, descriptions and decorative stamps were still in English in Russian and Kazakh mode. I therefore prepared exchange 06 with more specific requirements.

# 

# Another example was the missing cards after the translation update. Bolt identified the hidden template card as the cause and reported that cloned cards were being created with the `hidden` attribute. It then described a fix that removes this attribute from the cloned cards.

# 

# I also checked the wording, visual style, fonts and privacy content myself. AI-generated text was not treated as automatically correct.

# 

# \## Limitations of AI use

# 

# Bolt sometimes reported that a task was completed without making changes or independently checking the result in a browser. Its statements about successful builds and rendering were treated as tool responses, not as independent test evidence.

# 

# AI-generated Kazakh translations also required additional human review because natural wording and correct terminology are important.

# 

# The final responsibility for the content, design decisions, testing and approval remained with me.

