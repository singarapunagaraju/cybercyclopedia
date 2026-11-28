# CyberCyclopedia

**Explore. Learn. Secure. Evolve.**

A responsive cybersecurity knowledge and learning website starter.

## Included
- Responsive landing page
- Learning paths for SOC, ethical hacking, DFIR and foundations
- Cybersecurity topic directory and toolkit overview
- Searchable/filterable starter article cards
- Three beginner-friendly article pages
- Mobile navigation and favicon

## Deploy with Cloudflare Workers (Static Assets)
This repository is plain HTML, CSS and JavaScript. For Cloudflare's Git-connected **Workers** flow, use a static-assets deployment configuration:
- Build command: leave blank (no build step required)
- Build output directory / assets directory: `./` or repository root, if the screen asks for it
- If Cloudflare's Worker setup requires a build command or a `wrangler` configuration, stop and use **Workers & Pages → Create application → Pages → Connect to Git** for a Pages project, or add a suitable `wrangler.jsonc` static-assets configuration. Do not invent a build command.

For a classic Cloudflare Pages project:
- Framework preset: None
- Build command: leave blank
- Build output directory: `/` (repository root)

## Local preview
Open `index.html` in a browser. No package installation is needed.

## Customize before launch
- Replace the placeholder contact email in `index.html` with an address you control, or remove the contact link.
- Add your own author details and social links if desired.
- Verify all content and add original, sourced articles before promoting the site.
- Do not present the starter cards as live news or real-time threat intelligence.

## Safety
Only perform security testing on systems you own or have explicit authorization to test.
