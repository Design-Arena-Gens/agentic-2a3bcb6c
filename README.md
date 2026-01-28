# Abdul Salam CLI & Companion UI

A dual experience that pairs a terminal-first scaffolding tool with a polished web overview. Ship Abdul Salam branded sites in seconds with curated templates for landing pages, dashboards, and rapid experiments.

## CLI usage

Install dependencies and link the CLI locally:

```bash
npm install
npm link
```

Generate a project:

```bash
# Create a landing page project
abdul-salam create my-portfolio

# Run in guided mode
abdul-salam create studio-site --interactive

# Inspect templates
abdul-salam list
```

Each template produces a ready-to-deploy static site with rich styling. Open the generated `index.html` directly or serve the folder with `npx serve`.

## Companion web app

The Next.js web UI highlights the CLI features and gives a visual teaser. Start it with:

```bash
npm run dev
```

Then open http://localhost:3000.

## Roadmap ideas

- Add Tailwind & Next.js template generation
- Offer theme tokens and typography packs
- Publish the CLI to npm

---

Made for creatives who move fast with Abdul Salam aesthetics.
