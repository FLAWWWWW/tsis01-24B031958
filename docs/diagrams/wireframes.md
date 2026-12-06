# Low-fidelity wireframes

Text wireframes (editable). Style details (palette, collage and comic look) are described in `docs/03_design.md`.

## Desktop (about 1280 px wide)

```
+----------------------------------------------------------------------------+
| [TOP]   INTRO  EDUCATION  SUBJECTS  ACTIVITIES  PROJECTS  PLANS  CONTACT   |
|                                                         [KZ] [RU] [EN]     |
+----------------------------------------------------------------------------+
|                           (label: portfolio)                               |
|                     N A M E   (cut-out letters)                            |
|                              tagline                                       |
|                +------------------------------------+                      |
|                |  short bio (speech bubble)         |                      |
|                +------------------------------------+                      |
|                              [ scroll hint ]                               |
+----------------------------------------------------------------------------+
|  EDUCATION  (cut-out title)                                                |
|  +-------------------------+   +-------------------------+                 |
|  | KBTU, major             |   | Previous school         |                 |
|  +-------------------------+   +-------------------------+                 |
+----------------------------------------------------------------------------+
|  SUBJECTS  (cut-out title)                                                 |
|  +-------------------------------------------------------+                 |
|  | Unity I        - one line                             |                 |
|  +-------------------------------------------------------+                 |
|  | Blender        - one line                             |                 |
|  +-------------------------------------------------------+                 |
|  | ... (5 cards in total)                                |                 |
|  +-------------------------------------------------------+                 |
+----------------------------------------------------------------------------+
|  ACTIVITIES  (cards: hobbies, achievements, extracurricular)               |
+----------------------------------------------------------------------------+
|  PROJECTS    (2 cards with links to itch.io, open in a new tab)            |
+----------------------------------------------------------------------------+
|  PLANS       (2 cards)                                                     |
+----------------------------------------------------------------------------+
|  CONTACT     (Telegram link, email link)                                   |
+----------------------------------------------------------------------------+
|  PRIVACY     (short statement)                                             |
+----------------------------------------------------------------------------+
```

## Mobile (375 px wide)

```
+---------------------------+
| [TOP]  [KZ][RU][EN]  [=]  |   [=] = menu button (data-testid menu)
+---------------------------+
|   (label: portfolio)      |
|    N A M E                |
|    tagline                |
|  +---------------------+  |
|  | short bio           |  |
|  +---------------------+  |
+---------------------------+
| EDUCATION                 |
| +-----------------------+ |
| | KBTU, major           | |
| +-----------------------+ |
| +-----------------------+ |
| | Previous school       | |
| +-----------------------+ |
+---------------------------+
| SUBJECTS                  |
| +-----------------------+ |
| | Unity I - one line    | |
| +-----------------------+ |
| | ... one card per row  | |
| +-----------------------+ |
+---------------------------+
| ACTIVITIES (one per row)  |
| PROJECTS   (one per row)  |
| PLANS      (one per row)  |
| CONTACT                   |
| PRIVACY                   |
+---------------------------+
```

When the menu button is open, the section links appear as a vertical list under the header. Every block stacks in one column, so there is no horizontal scrolling.
