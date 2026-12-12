# Theodoros Rodovitis — Personal CV

[Open the live website](https://theorodovitis.github.io/theo_cv/)

A professional home for my work in forestry, geospatial analysis, and Earth observation.

## Where to make updates

- **Home page and introduction:** `_pages/about.md`
- **CV dropdown and document links:** `_pages/cv.md`
- **CV and Occupational Profile PDFs:** `assets/pdf/`
- **Projects index and summaries:** `_pages/projects.md`
- **Project detail pages:** for example, `_pages/storm-daniel.md`
- **Email and public profiles:** `_data/socials.yml`
- **Website title, address, and published pages:** `_config.yml`

To add a project, create its detail page in `_pages/`, add that file to the explicit `include` list in `_config.yml`, and add a summary card linking to its page in `_pages/projects.md`. The Projects page contains one example card and the Storm Daniel detail page to use as a pattern.

## A beginner-friendly GitHub workflow

1. Create a branch for a change. A branch is a safe draft alongside the live version.
2. Edit the relevant files and compare the branch with `main`.
3. Open a pull request to review the changes.
4. Merge when the draft is ready. GitHub Pages then rebuilds and publishes the website.

The **CV** navigation item is a dropdown. Its two choices point directly to the CV and Occupational Profile PDFs, so visitors can open either document without going through a project-style detail page. To update a document, replace its PDF in `assets/pdf/` and keep the existing filename, or change the corresponding child link in `_pages/cv.md`. The page body keeps the same choices available as a simple fallback.

## About the site

The website uses [Jekyll](https://jekyllrb.com/) and the [al-folio project](https://github.com/alshedivat/al-folio). The shared template provides the page framework; the content and visual direction here are personalized for this site.
