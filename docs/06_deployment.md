# \# Deployment and launch

# 

# \## Hosting platforms (all must use HTTPS)

# 

# The selected hosting platform is \*\*InfinityFree\*\*. It was chosen because it provides free static website hosting and supports uploading the project files directly without requiring a backend or database.

# 

# The website is designed to be uploaded to the `htdocs` directory. The contents of `src/` include the HTML, CSS, JavaScript, translations and favicon.

# 

# The planned deployment steps are:

# 

# 1\. Create an InfinityFree hosting account and a free subdomain.

# 2\. Open the File Manager or connect through FTP.

# 3\. Upload all files from `src/` into the `htdocs` directory.

# 4\. Open the website using its HTTPS address.

# 5\. Check that all assets load correctly and that there are no mixed-content warnings.

# 

# \## Public URL

# 

# \*\*Hosting provider:\*\* InfinityFree

# 

# \*\*Public website URL:\*\* \[ADD THE ACTUAL HTTPS URL AFTER DEPLOYMENT]

# 

# The URL must use HTTPS rather than HTTP.

# 

# \## Release tag

# 

# \*\*Planned release tag:\*\* `v1.0`

# 

# The GitHub repository is:

# 

# https://github.com/FLAWWWWW/tsis01-24B031958

# 

# The release tag should identify the final version submitted for assessment. The final tag and its commit SHA must be checked in Git before submission.

# 

# \## Launch date

# 

# \[ADD THE ACTUAL DEPLOYMENT DATE]

# 

# \## Screenshots

# 

# The repository contains screenshots from the development stages:

# 

# \- `docs/evidence/first\_screenshots/` — first Bolt version

# \- `docs/evidence/second\_screenshots/` — second version

# \- `docs/evidence/third\_screenshots/` — third version

# \- `docs/evidence/fourth\_screenshots/` — fourth version

# \- `docs/evidence/fifth\_screenshots/` — fifth version

# 

# These screenshots document the development process and visual corrections.

# 

# Final deployment screenshots should be added to `docs/evidence/` after checking the hosted website. They should show the public website in desktop and mobile layouts and demonstrate the three language options.

# 

# \## Checks on hosted site

# 

# The following checks are required after deployment:

# 

# | Check | Expected result | Status |

# | --- | --- | --- |

# | Open the public URL | Website loads over HTTPS | Pending |

# | Language switching | Kazakh, Russian and English display correctly | Pending |

# | Language persistence | Selected language remains after reloading | Pending |

# | Navigation | All eight sections are reachable | Pending |

# | Responsive layout | No horizontal scrolling at 375 px | Pending |

# | Project links | Both itch.io links open correctly over HTTPS | Pending |

# | Contact information | Only public Telegram and email are displayed | Pending |

# | Privacy statement | No personal data collection; only language preference is stored | Pending |

# | Browser compatibility | Works in Chrome and Firefox or Edge | Pending |

# | Performance | Lighthouse and loading-time checks meet the project requirements | Pending |

# 

# The detailed test procedures are listed in `docs/tests.csv` and `docs/04\_testing.md`.

# 

# \## Hosting limitations

# 

# InfinityFree is a free hosting service, so it has some limitations:

# 

# \- There is no guaranteed uptime, and the website may occasionally be slow or unavailable.

# \- Hosting performance can depend on server load.

# \- The project has no backend or database and is limited to static website functionality.

# \- The website depends on JavaScript for language switching and dynamic card rendering.

# \- The project uses a free subdomain rather than a custom domain.

# 

# The source code is kept in the GitHub repository as a backup. The website can be uploaded again from the `src/` directory if necessary.

