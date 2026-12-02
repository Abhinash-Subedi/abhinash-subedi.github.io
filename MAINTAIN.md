# How to maintain this website without coding

This guide is for the person who will update the website content. You do **not** need to change any code. Almost all words you see on the site live in the `content/` folder as simple `.md` text files.

---

## The golden rules

1. Work inside `content/`, `public/images/`, and `public/cv/` only.
2. Files whose names start with `_` are templates. They are **not** shown on the website. Copy them; do not rename them.
3. Keep the `---` lines at the top of each file. Everything between them is called "frontmatter" and tells the site what to show.
4. Change only the words between quotation marks `" "`.
5. `draft: false` means published. `draft: true` means hidden.
6. Use lowercase file names with dashes instead of spaces, for example `2026-11-30-community-health.md`.
7. After saving on GitHub, wait a minute and refresh the website. If you are viewing it locally, stop and restart `npm run dev`.

---

## What you can maintain

| What you want to change | Where to go |
| --- | --- |
| Homepage top header text | `content/home/hero.md` |
| Homepage introduction text | `content/home/introduction.md` |
| Homepage "Areas of Interest" heading | `content/home/interests.md` |
| Homepage "Selected Work" heading and description | `content/home/portfolio.md` |
| Blog articles | `content/blog/` |
| Public health updates | `content/health-updates/` |
| Experience highlights | `content/experience/` |
| Areas of interest cards | `content/interests/` |
| Portfolio projects | `content/portfolio/` |
| CV summary and skills | `content/cv/profile.md` |
| CV education | `content/cv/education/` |
| CV training | `content/cv/training/` |
| Photos and illustrations | `public/images/` |
| CV PDF file | `public/cv/` |

---

## Edit a fixed homepage file

These four files have fixed names. Open one, click the pencil icon on GitHub, edit the words, then commit. **Do not rename them.**

### `content/home/hero.md`

| Field | What it controls |
| --- | --- |
| `eyebrow` | Small uppercase line above the main heading |
| `heading` | The big "Hello, I'm..." heading |
| `lead` | The first paragraph under the heading |
| `note` | The second, shorter paragraph |
| `primaryButton` | Portfolio button label |
| `secondaryButton` | Blog button label |
| `connectLabel` | Small "Connect" label under the buttons |

### `content/home/introduction.md`

| Field | What it controls |
| --- | --- |
| `sectionLabel` | Small `01 · Introduction` label |
| `heading` | Section heading |
| `quote` | The quoted line |
| `paragraphs` | The paragraph list. Every paragraph starts with `- ` |
| `readMoreLabel` | Link text to the About page |

### `content/home/interests.md`

| Field | What it controls |
| --- | --- |
| `sectionLabel` | Small `02 · Focus & Curiosity` label |
| `heading` | Section heading |

### `content/home/portfolio.md`

| Field | What it controls |
| --- | --- |
| `sectionLabel` | Small `03 · Portfolio` label |
| `heading` | Section heading |
| `intro` | Description under the heading |
| `linkLabel` and `linkLabelSuffix` | The "Explore All 6 Projects" link text |

---

## Add or edit a blog article

1. Open `content/blog/_TEMPLATE.md` and copy all of its text.
2. Click **Add file → Create new file** in the `content/blog` folder.
3. Name it like `2026-11-30-what-i-learned.md`.
4. Fill in these fields:

| Field | What to write |
| --- | --- |
| `title` | Article title |
| `date` | `YYYY-MM-DD`, for example `2026-11-30` |
| `category` | A short category such as `Daily Learning` |
| `language` | `ne` for Nepali, `en` for English |
| `image` | Cover image path, for example `/images/blog-journey.jpg` |
| `imageAlt` | Short description of the image for screen readers |
| `socialImage` | Optional sharing image for Facebook/LinkedIn; use JPG or PNG at 1200 × 630 px. Leave empty to use `image` |
| `draft` | `true` hides it; `false` publishes it |

5. Write the article below the second `---`. You can use `##` for headings, `-` for lists, and `**bold**`.
6. Commit the file.

When someone shares the article link on Facebook or LinkedIn, the site shows the article title, your name, a short description, and the `socialImage`.

---

## Add a public health update

1. Copy `content/health-updates/_TEMPLATE.md`.
2. Create a new file in `content/health-updates/`, for example `2026-11-30-new-guideline.md`.
3. Fill in:

| Field | What to write |
| --- | --- |
| `title` | Short headline |
| `date` | `YYYY-MM-DD` |
| `category` | One of: `Nepal Health`, `Global Health`, `Health Policy`, `Digital Health`, `SRHR`, `Research & Evidence` |
| `source` | Name of the journal, organization, or news source |
| `url` | Link to the original source |
| `summary` | Two plain-language sentences |
| `sample` | Keep `false` |
| `draft` | `false` to publish |

Newest dates appear first.

---

## Add an experience highlight

1. Copy `content/experience/_TEMPLATE.md` into a new file in `content/experience/`.
2. Fill in `role`, `organization`, `duration`, `date`, `location`, and `description`.
3. Keep `sample: false` and change `draft` to `false`.
4. Commit. These entries appear on the homepage, About page, and CV page automatically.

The `date` line only controls order. The `duration` line is what visitors read.

---

## Add an area of interest

1. Copy `content/interests/_TEMPLATE.md` into a new file in `content/interests/`.
2. Fill in `title` and `description`.
3. Choose one `icon`: `heart-pulse`, `bar-chart-3`, `megaphone`, or `laptop`.
4. Choose an `order` number. `1` appears first, `2` second, and so on.
5. Change `draft` to `false` and commit.

---

## Add or edit a portfolio project

1. To edit, open the file in `content/portfolio/` and click the pencil icon.
2. To add, copy `content/portfolio/_TEMPLATE.md` into a new file in that folder.
3. The filename becomes the web address. `global-health-project.md` becomes `/portfolio/global-health-project`.
4. Fill in:

| Field | What to write |
| --- | --- |
| `title` | Project title |
| `category` | Short category label |
| `description` | Two or three sentences shown on cards |
| `image` | `/images/your-image.jpg` |
| `imageAlt` | Short image description |
| `timeframe` | Text such as `Ongoing` or `2025` |
| `order` | Card order; `1` is first |
| `overview` | Longer text shown on the project page |
| `keyElements` | A list; each line starts with `- ` |
| `sample` | Keep `false` |
| `draft` | `false` to publish |

To hide a project without deleting it, set `draft: true`.

---

## Maintain the CV

### Summary and skills

Open `content/cv/profile.md`. Change the `summary:` line and the `skills:` list. Each skill starts with `- `.

### Education

Copy `content/cv/education/_TEMPLATE.md` into a new file in that folder. Fill in `degree`, `institution`, `duration`, `date`, and `details`, then set `draft: false`.

### Training

Copy `content/cv/training/_TEMPLATE.md` into a new file in that folder. Fill in `title`, `provider`, `year`, and `date`, then set `draft: false`.

`date` only controls order. `duration` and `year` are the text visitors read.

---

## Images: correct sizes and ratios

The website crops images to fit its boxes. To avoid your photo being cut, use these ratios:

| Where the image appears | Ratio to design | Example size |
| --- | --- | --- |
| Blog cover image and blog cards | **16:10 landscape** | `1920 × 1200` px or `1600 × 1000` px |
| Homepage smaller blog cards | 16:9 landscape | `1920 × 1080` px |
| Portfolio cards and project pages | **16:10 landscape** | `1920 × 1200` px or `1600 × 1000` px |
| Profile picture on Home/About | **4:5 portrait** | `800 × 1000` px |
| Facebook/LinkedIn blog share image | **1.91:1 landscape** | `1200 × 630` px |

**Best single choice for blog and portfolio:** design all landscape images at **16:10** and export them as JPG, PNG, or WebP. Keep the main subject away from the edges because cards zoom in slightly on hover.

For Facebook and LinkedIn sharing, use a **JPG or PNG**, not SVG. Add it as `socialImage` in that blog post. If `socialImage` is empty, the normal `image` is used, but SVG images may not show correctly in social previews.

How to add an image:

1. Put the file in `public/images/`. Use a lowercase name with dashes, for example `community-health-workshop.jpg`.
2. In a markdown file, write the path like this: `image: "/images/community-health-workshop.jpg"`.
3. Always fill in `imageAlt` with a short description of the photo.

Photos written inside a blog article have no fixed ratio; they fit the article width naturally.

---

## Replacing the CV PDF

1. Replace `public/cv/Prakash-Subedi-CV.pdf` with the official PDF, keeping the **same filename**.
2. Commit the new file.
3. If you want a different filename, ask the developer to update `cvPdfPath` in `src/data/site.ts`.

---

## How to publish

On GitHub, every saved change is a "commit." After committing:

- The GitHub version updates automatically when the site is connected to GitHub Actions.
- On your own computer, run `npm run dev`, open `http://localhost:3000`, and stop with **Ctrl + C**.
- If the page looks old, press **Ctrl + Shift + R** (Windows/Linux) or **Cmd + Shift + R** (Mac).

---

## Things the maintainer cannot change from `content/`

Ask the developer if any of these need changing:

- Name, tagline, email address, LinkedIn link, location, site URL, and navigation labels (`src/data/site.ts`).
- Profile picture file name/path (`src/data/site.ts`).
- Contact form behavior. It prepares an email in the visitor's email app; it does not store or send messages itself.
- Colors, fonts, button styles, page layout, and animations.
- Website address or custom domain: follow [DOMAIN-SETUP.md](DOMAIN-SETUP.md) carefully, or ask the developer.

---

## Final checklist before the site is truly ready

- [ ] Real name, email, LinkedIn, and location are in `src/data/site.ts`.
- [ ] Real CV PDF replaces `public/cv/Prakash-Subedi-CV.pdf`.
- [ ] Real portrait photo is in `public/images/` at 4:5 ratio.
- [ ] Experience, education, and training entries describe real history, not sample wording.
- [ ] Health update `url` links go to real sources, not `example.org`.
- [ ] All blog and portfolio images use 16:10 landscape and have `imageAlt` text.
- [ ] Important blog posts have a JPG/PNG `socialImage` at 1200 × 630 px for sharing.
- [ ] Every published entry has `draft: false`; anything unfinished has `draft: true`.
