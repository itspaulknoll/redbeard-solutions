# Redbeard Solutions Website Instructions

## Project

This repository contains the static website for Redbeard Solutions. GitHub Pages
publishes the files in the repository root at `https://redbeardtampa.com`.

The site uses plain HTML, CSS, and JavaScript. Do not introduce a framework,
package manager, build step, or deployment service unless the user explicitly
requests that architectural change.

## Working Agreement

- You may inspect, edit, and test the website in the local workspace.
- Do not create a git commit unless the user explicitly asks for a commit.
- Do not push to a remote unless the user explicitly asks for a push.
- A request to edit, test, commit, or push authorizes only the named actions.
- Never publish or prepare social-media announcements as part of this
  repository's workflow. Social content is handled in a separate chat unless
  the user explicitly changes this instruction.
- Preserve unrelated user changes in the worktree.

## Implementation Conventions

- Follow the structure and visual language already established in nearby pages.
- Prefer shared rules in `style.css` and shared behavior in `script.js` over
  duplicating new code across pages.
- Keep internal links relative so they continue to work on GitHub Pages and the
  custom domain.
- Keep `CNAME` in the repository root and do not change its value without an
  explicit request.
- Do not place secrets, tokens, credentials, or private customer data in this
  public repository.
- Maintain the site's Content Security Policy when adding external resources.
  Update it only when the requested feature requires a new trusted origin.
- Preserve accessible HTML: meaningful headings, image alt text, keyboard-usable
  controls, and descriptive link text.

## Validation

For changes proportional to their scope:

1. Review `git diff` and `git status`.
2. Check changed pages for missing local assets and broken relative links.
3. Serve the repository locally with `python3 -m http.server` when browser
   behavior or layout needs verification.
4. Test affected pages at desktop and mobile viewport sizes.
5. Check the browser console when JavaScript or external embeds are affected.

See `DEPLOYMENT.md` for deployment details and
`docs/BLOG_PUBLISHING.md` for the blog workflow. Follow the rollback plan in
`DEPLOYMENT.md` if a published change must be reversed.
