# MBA Research Hub

A live dashboard for two MBA research projects: landing page, per-researcher roadmaps, progress, references still needed, and in-browser document previews (PDF, Word, Excel, PowerPoint).

Static site: HTML, CSS and JavaScript, no build step.

## Run locally

```
python -m http.server 8765
```

Then open http://127.0.0.1:8765

## Edit content

All text, roadmaps, progress and document lists live in `data.js`.

## Documents

The `docs/` folder (research documents shown in the Documents section) is not stored in this repository. Add the files locally under `docs/sachini/` and `docs/tharindu/` as listed in `data.js` to enable previews.
