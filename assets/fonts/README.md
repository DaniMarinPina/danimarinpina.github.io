# Web fonts

Self-hosted (no requests to Google Fonts), subset to Latin with `pyftsubset`.

| File | Family | Source | Licence |
|---|---|---|---|
| `plex-sans-*.woff2`, `plex-mono-400.woff2` | IBM Plex Sans / Mono | © 2017 IBM Corp., Reserved Font Name "Plex" (from TeX Live) | SIL OFL 1.1, `OFL-Plex.txt` |
| `newsreader-400*.woff2` | Newsreader | © 2020 The Newsreader Project Authors, [google/fonts](https://github.com/google/fonts/tree/main/ofl/newsreader) | SIL OFL 1.1, `OFL-Newsreader.txt` |

Newsreader is the variable font pinned to weight 400 (`fonttools varLib.instancer
wght=400`); the optical-size axis is kept, so large headings use the display cut.
It is declared as `"CV Serif"` in `../css/site.css`.
