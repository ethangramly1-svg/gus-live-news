# Gus Live News

A breaking-news style website prototype, made for entertainment.

> **Disclaimer:** Gus Live News is a made-up creation, a prototype and an experiment.
> The headlines, people, quotes and events on it are placeholders or fiction, and nothing here is real news.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page layout |
| `news-data.js` | **Every headline, time, byline, photo and video link.** Edit this file to fill in the page |
| `news.css` | Styles |
| `news.js` | Builds the page from `news-data.js` |
| `images/` | Put photos here and set their names in `news-data.js` (for example `photo: "images/lead.jpg"`) |
| `wireframe-original.html` | The original design wireframe, kept for reference |

## Sections with fill-in spots

- **Top bar:** logo, menu and WATCH LIVE button
- **LATEST:** scrolling headline strip
- **BREAKING:** lead story with headline, summary, byline and lead photo
- **LIVE UPDATES:** a timeline of timed entries, newest first
- **TOP STORIES:** six story cards with photos
- **ON AIR:** a video box (paste a YouTube link into `onAir.video`) and the show schedule
- **Alerts sign-up:** for show only, nothing is sent
- **Footer:** with the entertainment-only disclaimer

Any photo spot left as `photo: ""` shows a labeled placeholder box, so you can see where each picture goes.

## Viewing it

Open `index.html` in a browser. Because it's a plain static site, it also works as-is on Vercel or GitHub Pages.
