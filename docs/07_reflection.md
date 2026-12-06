# \# Reflection (400-600 words)

# 

# \## From first prompt to launch

# 

# This project taught me that creating a website with AI is not as simple as writing one prompt and accepting the result. I started with a basic idea: a personal portfolio website in a punk-zine and comic-book style. I wanted it to look different from a typical academic portfolio while still being readable and easy to use.

# 

# I used Bolt to generate the website with HTML, CSS and vanilla JavaScript. My first prompt described the visual style, content sections, languages and technical requirements. The first version looked interesting, but it also had problems. Some translations were incomplete, headings were difficult to read, and Bolt added text that I had not written.

# 

# Instead of starting again, I improved the project through several iterations. I made the requirements more specific, provided screenshots and wrote correction prompts. I also changed the visual direction to make the website less cluttered, improved the contrast and removed unnecessary effects.

# 

# One of the most important stages was the translation update. Russian became the source of truth, while English and Kazakh were translated from it. I also removed unsuitable jokes and text that Bolt had invented. After this update, I noticed that some card content and decorative stamps were still in English when Russian or Kazakh was selected. Later, another problem appeared: cards disappeared from several sections. Bolt identified the hidden template attribute as the cause and described a fix in exchange 06.

# 

# This process showed me that each AI-generated change can introduce new problems, even when the previous version looked correct.

# 

# \## What I verified

# 

# I reviewed the website through screenshots and compared the visible content with my original Russian text. I checked the visual changes between versions, including card readability, section headings, decorative elements and translations.

# 

# I also reviewed the source code structure. The website keeps its content in `translations.js`, its presentation in `styles.css` and its behaviour in `script.js`. I checked the language-switching logic, the use of `localStorage`, the external project links and the card-rendering function.

# 

# I learned that an AI response saying "fixed" is not the same as a successful test. For example, Bolt reported that the translations were complete, but my screenshots showed untranslated card content. This is why I kept my own screenshots and documented the problems instead of relying only on AI responses.

# 

# Claude was useful for planning, reviewing requirements and preparing documentation, while Bolt was mainly used to generate and modify the website.

# 

# \## Remaining limitations

# 

# Some parts still need additional verification. In particular, all three languages should be checked in a browser after the final implementation. The Kazakh translations need careful proofreading, and the storage fallback, external links and card rendering should be tested.

# 

# The website also depends on JavaScript, uses a single page for all languages and does not have a backend or database. Deployment and testing on the public hosting URL must also be confirmed.

# 

# \## Next improvement

# 

# My next step is to finish deployment on InfinityFree and complete the remaining tests from `docs/tests.csv`. I would also like to improve the accessibility and performance of the website after checking the Lighthouse results.

# 

# Overall, I learned that AI is a useful development assistant, but it cannot replace understanding the requirements, checking the code and making decisions about the final result. The most important skill I developed during this project was learning how to identify problems in AI-generated work and give more precise instructions to correct them.

