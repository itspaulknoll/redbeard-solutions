# Blog Publishing Workflow

Blog posts are standalone HTML files in the repository root. The archive is
`blog.html`, and posts currently follow the `blog-post-N.html` naming pattern.

## Create a Post

1. Find the highest existing post number and choose the next number.
2. Copy the newest post as the structural starting point.
3. Update the page title, article heading, publication date, summary, and body.
4. Keep the shared header, navigation, footer, stylesheet, script, Content
   Security Policy, direct Square payment link, and page metadata consistent
   with the other current pages.
5. Give the new post a useful description in `blog.html` and add it at the top
   of the archive.
6. Add the post URL and publication date to `sitemap.xml`.
7. Add the newest article to `feed.xml` and keep the feed ordered newest first.

## Update Navigation

- Change the former newest post's **Next Article** link to the new post.
- Set the new post's **Previous Article** link to the former newest post.
- Leave the new post's **Next Article** area empty until another post exists.
- Verify the complete previous/next chain around both affected posts.

## Review

- Proofread the title, date, excerpt, headings, and links.
- Confirm the description, canonical URL, Open Graph fields, publication date,
  and JSON-LD describe the new article accurately.
- Confirm all local images and documents exist and use relative paths.
- Check that `blog.html` links to the new post.
- Run `node tools/validate-site.mjs`.
- Preview the archive, new post, and adjacent post locally.
- Check desktop and mobile layouts.
- Review `git diff` and confirm only intended files changed.

## Publish

Committing and pushing happen only on explicit user instructions:

1. Commit when explicitly requested.
2. Push when explicitly requested.
3. GitHub Pages deploys the pushed `main` branch.
4. Verify the new post and archive on `https://redbeardtampa.com`.

Do not prepare or publish social-media announcements from this workflow. Social
content is handled in a separate chat unless the user explicitly changes that
policy.
