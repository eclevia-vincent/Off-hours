# Off Hours

A free, responsive Jekyll blog for GitHub Pages. All sample posts, biography, and illustrative AI-generated images are fictional examples; replace them before presenting the blog as your personal journal. The blog uses the chosen name Off Hours.

## 1. Publish for free (no coding or local Ruby required)

1. Create a free account at https://github.com/signup and verify your email address.
2. Go to https://github.com/new. Name the repository **YOUR-USERNAME.github.io**, replacing YOUR-USERNAME with your exact GitHub username. Select **Public** and create it (do not add a README, .gitignore, or license yet).
3. Extract the downloaded ZIP. Inside the extracted folder, open `off-hours`. The files `_config.yml`, `index.html`, and the folders `_posts`, `_layouts` and `assets` should be directly inside.
4. Open your new repository in GitHub. Click the link for **uploading an existing file** on the empty repo screen, or choose **Add file → Upload files**. Drag the contents of `off-hours` into the upload area, not the outer folder or ZIP. Preserve all folders; you can also use GitHub Desktop (below) if the browser upload doesn't preserve the directory structure. Verify that `_config.yml` and `index.html` appear at the repository root. Commit the files to the `main` branch.
5. Open the repository's **Settings → Pages**. Under Build and deployment, select **Deploy from a branch**, choose `main` and **/ (root)**, then **Save**. If Pages settings are unavailable, check that you own the repo and it is public.
6. GitHub builds the Jekyll website automatically. Watch the **Actions** tab for the Pages build/deployment status. After a successful deployment, return to Settings → Pages and select **Visit site**. Your URL will be `https://YOUR-USERNAME.github.io`. Changes can take several minutes to appear.
7. Optional but recommended: open `_config.yml`, click the pencil icon and replace the empty `url` with your live URL. Leave `baseurl: ""` for a user site. Commit the change.

GitHub Pages is free with a public repository; your site and source will be publicly visible. Do not put private photos, passwords, addresses, access tokens or confidential work information in any file. A personal domain is optional and not included or required.

Official help:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll

### Optional: GitHub Desktop (easier ongoing updates on Windows)

1. Install GitHub Desktop (free) from https://desktop.github.com/ and sign in.
2. Use **File → Clone repository**, choose your new repository, and choose a local directory.
3. Copy the files and folders inside `off-hours` into the cloned repository directory. Do not delete its hidden `.git` folder.
4. In GitHub Desktop, type a commit summary, click **Commit to main**, then **Push origin** (or **Publish branch** when shown). Continue with Pages setup above.
5. Later, edit files in that local clone using any editor, commit and push again. Pull changes first if you've edited on GitHub.com.

## 2. Make the site yours

| File | What to edit |
| --- | --- |
| `_config.yml` | Blog title, author, description, URL |
| `index.html` | Homepage introduction and tagline |
| `about.html` | Your own biography and interests |
| `_posts/` | Your blog articles |
| `_data/gallery.yml` | Gallery captions and photo names |
| `assets/images/` | Photographs |
| `assets/css/style.css` | Colors, typography, spacing |
| `_layouts/default.html` | Navigation and footer |
| `assets/js/main.js` | Category filtering and gallery lightbox |

Remove every sample file you don't want; remember to replace or remove the sample copy on the home, journal and about pages. Update the gallery captions to truthfully describe your own images. The four included images are AI-generated illustrations, not photographs of actual locations. They are included locally, so no remote image service or tracking is needed.

## 3. Write your first blog post

In GitHub, open `_posts`, then choose **Add file → Create new file**. Name it with today's date in the format `YYYY-MM-DD-your-title.md`. Jekyll uses the date in the filename; future-dated entries are normally hidden.

Paste the following, then write your article below the second dashed line. Use one category per post for the journal's filter to work as intended.

```markdown
---
title: "My first real entry"
categories: ["Life in Japan"]
summary: "A short summary of my first post."
photo: town
image_alt: "Describe the image here"
sample: false
---

Today I began writing my own journal.

## What I want to remember

Write your paragraph here. Use **bold**, *italic*, and lists.

- A small observation
- A new idea
```

Click **Commit changes**. The article will appear automatically in Journal, the relevant category, and Recent entries when it is one of the newest three posts. Categories are created automatically from post metadata. Keep `sample: false` only for your actual writing. Use `sample: true` for examples.

## 4. Add your photographs

- Upload your own JPEGs into `assets/images/`. Use simple lowercase file names without spaces.
- For a post cover, use a stock starter image by setting `photo: road`, `shrine`, `town` or `desk`. Or add your own image using `image: /assets/images/my-photo.jpg` (the optional image field takes precedence over photo).
- Set `image_alt` to a short, meaningful description of each cover.
- For gallery items, upload a JPEG, then add an entry to `_data/gallery.yml` with the filename without its .jpg suffix. For example:

```yaml
- photo: my-photo
  title: Weekend walk
  alt: Describe what is visible in the photo
  caption: Add a true caption here.
```

- Before publishing, confirm you have permission to share every picture. Remove sensitive personal information and location metadata from photos when appropriate.

## 5. Optional: preview locally

The online setup above needs no software besides a browser. For local development use Ruby and Bundler (free), following the installation guide for your operating system: https://jekyllrb.com/docs/installation/

Open a terminal inside the project directory:

```sh
bundle install
bundle exec jekyll serve
```

Visit http://localhost:4000 in your browser. Stop the server with Ctrl+C. For a production build:

```sh
bundle exec jekyll build
```

The output appears in `_site/`, which is ignored by Git. Avoid uploading the generated folder instead of the original Jekyll source.

## 6. Project-site alternative and troubleshooting

- If the repo is named anything other than YOUR-USERNAME.github.io, it is normally served at https://YOUR-USERNAME.github.io/REPOSITORY-NAME/. Set `url: "https://YOUR-USERNAME.github.io"` and `baseurl: "/REPOSITORY-NAME"` in _config.yml.
- **404 at homepage:** confirm branch and root publishing source, and that index.html is in the root. Wait for the Pages deployment to finish.
- **Missing styling/images:** verify folder names, case, and baseurl.
- **Posts missing:** check filename format, date, YAML front matter, and _posts folder. Use straight quotes and do not put a space before the first triple-dash line.
- **Build failure:** open Actions, inspect the most recent Pages run, and check the first relevant error. Correct the file and commit again.
- **Preview looks like raw templates:** don't double-click index.html; it needs a Jekyll build, either locally or through GitHub Pages.

No account, subscription, analytics service, database, external font or paid hosting is required beyond a free GitHub account.
