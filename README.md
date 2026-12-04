# AIFDE: AI Forward Deployed Engineer Plan

A research-backed, 24-week plan for becoming an AI Forward Deployed Engineer. It combines **Anthropic's Claude FDE path** (and Claude Frontier Academy) with **AWS's FDE pathways** (Ground / Orchestrate / Prove), and is published as a MkDocs Material site on GitHub Pages.

**Site:** https://akashtalole.github.io/AIFDE/

## Local preview

```bash
pip install -r requirements.txt
mkdocs serve
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
