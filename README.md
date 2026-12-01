# noobcrab.github.io

The home page of noobcrab's games and tools: https://noobcrab.github.io/

A static page on GitHub Pages, no server and no build step. Every work and every
link comes from [`works.json`](works.json); the page (`index.html`, `style.css`,
`main.js`) only draws it.

## Adding a work

Add an entry to `works` in `works.json`. Home lists every work in this order; Games, Tools and Others list their own.

| Field | |
|---|---|
| `id` | short name, unique |
| `title` | |
| `kind` | `game` (the Games tab), `tool` (Tools); anything else, e.g. `mod` or `app`, goes under Others; `support` (the Ko-fi entry) shows on Home only, after every work |
| `status` | e.g. `Released`, `In development`, `Coming soon` |
| `version` | optional |
| `blurb` | one or two sentences |
| `image` | cover picture URL, 630 × 500 looks best (an itch.io cover's `original` URL works) |
| `icon` | optional, shown in place of a cover when there is no `image` |
| `platforms` | e.g. `["Windows", "Linux", "Web"]` |
| `price` | e.g. `Free`, `Free 7-day trial` |
| `source` | `open` (shows an "Open source" badge) or `closed` |
| `note` | optional, e.g. what the player needs |
| `links` | `[{ "label": "itch.io", "url": "..." }, ...]`, the first one is the main button |
| `hidden` | optional, `true` keeps it off the page |

The top of the page is `profile`: `tagline` (the green line) and `about` (the text under it).

## Changing the page itself

After changing `style.css` or `main.js`, raise the `?v=` number on both in
`index.html`: browsers keep the old files for up to 10 minutes otherwise, and a
new `index.html` with an old `main.js` cannot draw the list.

## Looking at it locally

```
python3 -m http.server 8000
```

then open http://localhost:8000/ (opening `index.html` as a file cannot read `works.json`).
