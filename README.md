# ha1qal.github.io/portfolio

My CTF and Hack The Box writeups, as a small static site.

## Add a writeup

1. Put the `.md` file and its screenshots in `content/`.
2. Add one line to `src/posts.mjs` (newest first within its event).
3. Run `npm install` once, then `npm run build`.
4. Commit everything and push. GitHub Pages serves the result.

The build shrinks screenshots to WebP and highlights code. It fails if a link is broken or a `DANTE{}`, `POO{}` or `HTB{}` flag isn't redacted. It can't spot plain 32-character HTB flags or flags inside screenshots, so check those by hand.

| Path | What it is |
| --- | --- |
| `content/` | Markdown and original screenshots |
| `src/` | Generator, styles, script, header artwork |
| `writeups/`, `notes/`, `about/`, `assets/` | Generated, don't edit |
