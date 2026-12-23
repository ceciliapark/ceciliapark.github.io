# So-hyeon Park – Academic website

GitHub Pages + Minimal Light. Content is editable in GitHub using Markdown.

## Update profile
Edit `_config.yml` (title, position, profile_bio, optional email, google_scholar, cv_link, linkedin). Portrait: `assets/img/profile.webp`.

## Edit pages
- `index.md`: About
- `research.md`: Research
- `publications.md`: Publications
- `cv.md`: CV
- `clinical.md`: Clinical Practice

## Publish a post
Create a file named `_posts/YYYY-MM-DD-short-title.md`. Start on line one (no blank line):

```yaml
---
title: "Your post title"
categories: ["Statistics & R"]
---
```

Then write the post in Markdown. The theme handles the layout, blog list, categories, and home page recent posts automatically. Add categories to `blog_categories` in `_config.yml` to control the menu order. Unlisted categories are also picked up automatically.

Theme: Minimal Light (CC0), by Yaoyao Liu, with custom profile navigation.

## Visual editor (Pages CMS)

Open [Pages CMS](https://app.pagescms.org/) and sign in with GitHub. Install its GitHub App with access to **only** this repository, then select `ceciliapark/ceciliapark.github.io` on the `main` branch. The root `.pages.yml` configures page and blog editing, categories, image uploads and profile links. Each saved change creates a commit; GitHub Pages publishes the result. Use an English filename slug if needed. The repository is public, so unpublished or confidential content should not be saved here.
