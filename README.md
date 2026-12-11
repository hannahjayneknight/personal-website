# hannahjayneknight.uk

Personal site. Static HTML, CSS and jQuery, served by a small Express app.

## Running it

```
npm install
npm start
```

Then open http://localhost:8080. The same command runs it on the EC2 box.

## Layout

```
index.html      all page content: home sections and project detail sections
script.js       section routing, and loading Thoughts posts from GitHub
css/style.css   vendor template CSS, with site customisations appended at the end
i/              compressed web images and video, by project
thoughts/       blog posts, one markdown file each
```

Project detail sections are hidden by default and shown by `data-target` on
the matching card. Anything with class `Project` is a detail view; anything
with class `Home` is part of the landing page.

## Writing a Thought

Add a markdown file to `thoughts/` named `YYYY-MM-DD-some-slug.md`, starting
with a single `#` heading:

```markdown
# The title of the post

First paragraph, which is used as the summary in the list.
```

Commit it. That is the whole process - you can do it in the GitHub web editor
without touching this machine or the server. Posts are read from GitHub at
runtime and sorted newest first, so a new post appears without a redeploy.

## Images

Everything in `i/` is already compressed for the web. Original, full
resolution source files are kept outside the repo in
`~/Desktop/personal-website-source-assets/`. If you add an image, resize it
first - roughly 1200px wide for detail shots, 800x1000 for cards.
