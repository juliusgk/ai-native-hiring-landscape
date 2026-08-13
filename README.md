# AI-Native Hiring Landscape

A single-page, searchable overview of HR/hiring tools that test, verify, or screen for AI fluency, hiring fraud, and interview integrity — website, slogan, pricing, target market, and product stack for each, plus a full side-by-side comparison grid.

Static site, no build step, no backend. Data lives in [`data/tools.json`](data/tools.json).

## Running locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly via `file://` won't work — the browser blocks the `fetch()` of `data/tools.json` under that protocol.)

## Publishing on GitHub Pages

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Save — the site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Updating the data

Edit `data/tools.json` directly. Each entry follows this shape:

```json
{
  "name": "Company",
  "domain": "company.com",
  "website": "https://company.com",
  "slogan": "Homepage tagline",
  "pricing": "Summary of public pricing, or \"Not publicly available\"",
  "target": "Who they sell to",
  "specification": "What the product does / value proposition",
  "productStack": ["Feature/module 1", "Feature/module 2"],
  "category": "Segment label (drives the filter dropdown)",
  "sourceNotes": "Where this was sourced and how current it is"
}
```

No build step is needed — the page reads the JSON file directly at load time.

## Data provenance

Compiled from Casuro's internal GTM playbooks (competitor landscape sections) plus live web research on each company's own site as of August 2026. Pricing, positioning, and even company existence (see the `LupaHire` entry) shift quickly in this space — treat this as a directional snapshot, not a live feed, and verify anything decision-relevant directly with the vendor. Each entry's `sourceNotes` field flags what's officially confirmed vs. third-party-estimated vs. unconfirmed.
