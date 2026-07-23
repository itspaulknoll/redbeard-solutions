# Deployment

## Production

- **Site:** https://redbeardtampa.com
- **Repository:** https://github.com/itspaulknoll/redbeard-solutions
- **Hosting:** GitHub Pages
- **Published branch:** `main`
- **Published directory:** repository root
- **Custom domain:** `redbeardtampa.com`, declared in the root `CNAME` file

There is no build step. GitHub Pages serves the committed HTML, CSS, JavaScript,
fonts, images, documents, and demo files directly.

## Local Preview

From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Use a local server instead of opening HTML
files directly so relative URLs and browser security behavior more closely match
the deployed site.

## Release Workflow

1. Make the requested changes locally.
2. Review the diff and test the affected pages.
3. Commit only when the user explicitly requests a commit.
4. Push only when the user explicitly requests a push.
5. A push to `main` triggers the existing GitHub Pages deployment.
6. After deployment, verify the changed production URL and critical embeds.

Committing and pushing are separate permissions. For example, a request to
"commit this" does not also authorize a push.

## Deployment Safety

- Keep `CNAME` at the repository root.
- Do not commit secrets or credentials; this is a public site.
- Do not add environment-dependent server code. GitHub Pages hosts static files.
- Treat changes to Calendly, Square, contact details, or the Content Security
  Policy as integration changes and test them in a browser.
- If a deployment fails, inspect the GitHub Pages deployment status before
  attempting additional changes.

## Rollback Plan

Before a push, a new commit exists only in the local repository and cannot
affect the production site. Revise it locally and test again before requesting
a push.

If a pushed commit causes a production problem:

1. Identify the commit that introduced the problem and the last known-good
   production state.
2. Create a new revert commit with `git revert <commit-sha>`. Prefer a revert
   over rewriting published history.
3. Test the reverted state locally, including the affected page and integrations.
4. Push the revert commit to `main` only with explicit user approval.
5. Wait for GitHub Pages to redeploy, then verify the production URL.

If several consecutive commits must be backed out, revert them in reverse order
and review the combined diff before pushing. Never remove or change `CNAME`
during a rollback unless the custom-domain configuration itself caused the
incident.

Social-media announcements are not part of this deployment workflow. They are
handled separately unless the user explicitly requests otherwise.
