# Redbeard Solutions Website

**Live Site:** [redbeardtampa.com](https://redbeardtampa.com)

**Repository:** [github.com/itspaulknoll/redbeard-solutions](https://github.com/itspaulknoll/redbeard-solutions)

---

## Overview

Redbeard Solutions is a veteran-owned technology company providing practical
residential and business technology services across Tampa Bay. The site covers
home computers, Wi-Fi, networking, smart home and AV support alongside Managed
IT, automation, cloud, infrastructure, and advanced commercial capabilities.

This website was designed, coded, and deployed using AI-assisted development—a
demonstration of our commitment to practical technology integration. The
original workflow used Claude/OpenClaw through Telegram; ongoing development is
now managed in Codex.

---

## Screenshots

### Home Page
![Redbeard Solutions Home Page](screenshot_home.png)
*Residential and business technology services homepage*

### Blog Section
![Blog Archive](screenshot_blog.png)
*Blog archive showcasing all technical articles with navigation*

### Blog Post View
![Individual Blog Post](screenshot_blog_post.png)
*Blog entry with full content, navigation, and AI workflow documentation*

---

## Tech Stack

### Core Technologies
- **HTML5** - Semantic markup and accessible structure
- **CSS3** - Modern CSS with custom properties, Flexbox, Grid
- **JavaScript** - Vanilla JS for interactive elements

### Deployment & Infrastructure
- **GitHub Pages** - Automatic deployment from main branch
- **Custom Domain** - redbeardtampa.com via CNAME

---

## AI Development Workflow

The active development workflow is:

```text
Request → Inspect → Edit → Test → Review → Commit → Push → Deploy
```

- Codex may inspect, edit, and test the local project.
- Commits are created only when explicitly requested.
- Pushes are performed only when explicitly requested.
- GitHub Pages deploys the static site after `main` is pushed.
- Social-media content is handled separately and is not part of this
  repository's publishing workflow.

Project-specific agent instructions are in [`AGENTS.md`](AGENTS.md), and
deployment details are in [`DEPLOYMENT.md`](DEPLOYMENT.md).

---

## Project Structure

```
redbeard-solutions/
├── README.md                    # This file
├── AGENTS.md                    # Codex project instructions
├── DEPLOYMENT.md                # GitHub Pages deployment workflow
├── index.html                   # Main landing page
├── residential.html             # Residential technology services
├── managed-it.html              # Managed IT services for businesses
├── capabilities.html            # Advanced commercial/government capabilities
├── team.html                    # Founders and company background
├── blog.html                    # Blog archive/index
├── blog-post-1.html ...         # Individual blog entries
├── style.css                    # Main stylesheet
├── script.js                    # Client-side interactivity
├── favicon.svg                  # Browser icon
├── sitemap.xml                  # Search-engine URL inventory
├── robots.txt                   # Search crawler guidance
├── feed.xml                     # Blog RSS feed
├── RBS-logo-small.jpeg          # Site branding
├── tools/
│   └── validate-site.mjs        # Dependency-free site checks
├── docs/
│   └── BLOG_PUBLISHING.md       # Repeatable blog workflow
└── assets/
    └── documents/               # Downloadable public documents
```

---

## Content Workflow

### Publishing a Blog Post

1. **Create entry:** `blog-post-N.html` (copy the newest post's structure)
2. **Update navigation:** Link from previous post, add to blog.html index
3. **Review:** Proofread, check links, and preview affected pages
4. **Validate:** Run `node tools/validate-site.mjs`
5. **Commit and push:** Only when each action is explicitly requested
6. **Deploy:** Automatic via GitHub Pages after the push to `main`

Full workflow: [`docs/BLOG_PUBLISHING.md`](docs/BLOG_PUBLISHING.md)

---

## Development Standards

This project follows Redbeard Solutions' core principles:

1. **Idempotent Operations** - Safe to run multiple times
2. **Testable & Reversible** - Can undo any change
3. **Pattern Consistency** - New code matches existing patterns
4. **Documentation** - Workflows are kept in the repository
5. **Controlled Publishing** - Commits and pushes require explicit approval

---

## License & Credits

**Built by:** Redbeard Solutions | AI-Driven Technology Integration

**Method:** AI-assisted development (originally Claude/OpenClaw; now Codex)

**License:** ISC / MIT

**Questions?** Use the contact options on the live site or submit a repository issue.

---

*Workflow documentation updated: 2026-07-23*
