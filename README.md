# hannahjayneknight.uk

Personal site. Static HTML, CSS and jQuery, no build step.

## Hosting

Served by GitHub Pages from the root of `master`, at
[hannahjayneknight.uk](https://hannahjayneknight.uk/).

**Pushing to `master` deploys.** There is no other deployment step; Pages
rebuilds within a minute or so of the push.

`CNAME` is what points the custom domain at Pages. Do not delete it: removing
it drops the site back to `hannahjayneknight.github.io`.

## Running it locally

```
npm install
npm start
```

Then open http://localhost:8080. The Express server in `server.js` exists only
for local preview, because the pages use absolute paths like `/i/...` that do
not resolve when opening the file directly. It is not involved in hosting.

## Layout

```
index.html      all page content: the home page and every project section
script.js       section routing, and loading Thoughts posts from GitHub
css/style.css   the whole stylesheet, about 300 lines
i/              compressed images and video, by project
thoughts/       posts, one markdown file each
CNAME           custom domain for GitHub Pages
```

Project sections are hidden by default and shown by `data-target` on the
matching row in the Work list. Anything with class `Project` is a detail view;
anything with class `Home` is part of the landing page.

## Writing a Thought

Add a markdown file to `thoughts/` named `YYYY-MM-DD-some-slug.md`, starting
with a single `#` heading:

```markdown
# The title of the post

First paragraph, which is used as the summary in the list.
```

Commit it to `master`. You can do this entirely in the GitHub web editor.

**The filename pattern is not optional.** Posts are listed by reading
`thoughts/` from GitHub at runtime, and the date shown in the list comes from
the filename. Anything that does not match `YYYY-MM-DD-slug.md` is skipped
silently rather than erroring, so the safest approach is to copy an existing
filename and edit it.

Because posts are fetched from GitHub rather than built into the page, a new
post appears as soon as it is committed.

## Images

Everything in `i/` is already compressed for the web. Full resolution
originals are kept outside the repo, in
`~/Desktop/personal-website-source-assets/`. If you add an image, resize it
first: roughly 1200px wide for a full-width shot, 220px for a small inline
one. Transparent PNGs must be composited onto a background before converting
to JPEG, or the transparency turns black.
