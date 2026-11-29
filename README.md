# Run this website on your computer

This is a simple guide for anyone who wants to see the personal website on their own computer, even if they have never used a code editor before.

The website shows pages like Home, About, Portfolio, Blog, Health Updates, CV, and Contact. Everything you need is inside this folder. There is no database to set up and no secret password file to create.

For day-to-day content edits, use the simpler [MAINTAIN.md](MAINTAIN.md) guide. It explains every `content/` file, image sizes, and what still needs a developer. To send changes feature by feature, use [COMMIT-GUIDE.md](COMMIT-GUIDE.md). To switch the website address or add a custom domain, use [DOMAIN-SETUP.md](DOMAIN-SETUP.md).

---

## Step 1: Install Node.js (one time only)

Node.js is the program that runs this website on your computer.

1. Go to https://nodejs.org
2. Download the **LTS** version (the big recommended button).
3. Open the downloaded file and click through the installation screens.
4. Restart your computer if the installer asks you to.

To check that it worked, open a Terminal (Mac/Linux) or Command Prompt / PowerShell (Windows) and type:

```bash
node --version
```

If you see a version number, you are ready. Node.js 20 or newer is recommended.

---

## Step 2: Open a terminal in this folder

You need to tell the terminal where the website files are.

- **Mac/Linux:** open Terminal, type `cd ` (with a space), then drag this project folder into the terminal window and press Enter.
- **Windows:** open File Explorer, right-click this folder, and choose **Open in Terminal** (or **Open PowerShell window here**).

You should now see the folder name in the terminal.

---

## Step 3: Download the website's building blocks (one time only)

In the terminal, type this and press Enter:

```bash
npm install
```

Wait until it finishes. It may take a minute or two. This downloads the small pieces of software the website needs. You only need to do this once, unless the website files are updated later.

> You need an internet connection for this step.

---

## Step 4: Start the website

In the same terminal, type:

```bash
npm run dev
```

Wait until you see a message like `Ready` or `Local: http://localhost:3000`.

Now open your web browser and go to:

**http://localhost:3000**

You should see the website. Click the menu links to visit the other pages.

---

## Step 5: Stop the website

When you are finished, click the terminal window and press **Ctrl + C** on your keyboard. The website will stop.

To see it again later, just do **Step 2**, then **Step 4**. You do not need to repeat `npm install` every time.

---

## Write a daily blog (no coding needed)

All blog posts are plain text files in `content/blog/` ending in `.md`. You do **not** need to open or change any code file.

1. Copy `content/blog/_TEMPLATE.md`.
2. Rename the copy like `2026-11-30-what-i-learned.md` (today's date + a short English name).
3. Open the file in any text editor and change only the top lines:
   - `title:` your title, in Nepali or English
   - `date:` today's date, like `2026-11-30`
   - `category:` for example `Daily Learning`
4. Below the second `---`, write your article in Nepali.

Simple writing shortcuts:

| To write | Type |
| --- | --- |
| Big heading | `## My heading` |
| List item | `- My point` |
| Bold text | `**important**` |
| Link | `[read more](https://example.com)` |

Posts are sorted by `date`, so the newest one appears first. To hide a post without deleting it, add `draft: true` to the top section.

Even easier: do it on GitHub without a terminal. Open the repo in a browser, go to `content/blog`, click **Add file → Create new file**, paste the contents of `_TEMPLATE.md`, name the file like `2026-11-30-what-i-learned.md`, then click **Commit new file**. The site publishes automatically.

---

## Add a public health update (no coding needed)

All updates are plain text files in `content/health-updates/` ending in `.md`. You do **not** need to open or change any code file.

1. Open the repo in a browser, go to `content/health-updates`, open `_TEMPLATE.md`, and copy all of its text.
2. Click **Add file → Create new file** and name the file like `2026-11-30-new-study.md` (today's date + a short English name).
3. Paste the text and fill in only the lines at the top:
   - `title:` the headline of the news or study
   - `date:` today's date, like `2026-11-30` (newest dates appear first)
   - `category:` one of `Nepal Health`, `Global Health`, `Health Policy`, `Digital Health`, `SRHR`, or `Research & Evidence`
   - `source:` the journal, newspaper, or organization
   - `url:` the full link to the original article or study, starting with `https://`
   - `summary:` two short sentences in plain language
   - `draft:` change `true` to `false` when you are ready to publish
4. Ignore the instructions below the second `---`; they are not shown on the site.
5. Click **Commit new file**. The site publishes automatically.

The homepage shows the **four newest** updates, and `/health-updates` shows all of them. To hide an update without deleting it, change `draft:` to `true`. Files whose names start with `_`, including `_TEMPLATE.md`, are never published. For a filled-in example, open `2026-11-20-example-study.md`.

---

## Add an experience highlight (no coding needed)

Experience highlights are plain text files in `content/experience/`. The same entries appear on the homepage, the About page, and the CV page, so you only add them once.

1. Open the repo in a browser, go to `content/experience`, open `_TEMPLATE.md`, and copy all of its text.
2. Click **Add file → Create new file** and name the file like `2026-01-15-public-health-role.md` (start date + a short English name).
3. Paste the text and fill in only the lines at the top:
   - `role:` your job title, fellowship, or volunteer role
   - `organization:` the organization or institution
   - `duration:` the text visitors see, like `Jan 2025 – Present`
   - `date:` the start date, like `2026-01-15` (this only controls the order — newest first — and is not shown)
   - `location:` city or country; leave it empty if not needed
   - `description:` two or three sentences about your responsibilities and contributions
   - `draft:` change `true` to `false` when you are ready to publish
4. Ignore the instructions below the second `---`; they are not shown on the site.
5. Click **Commit new file**. The site publishes automatically.

To hide an entry without deleting it, change `draft:` to `true`. Files whose names start with `_`, including `_TEMPLATE.md`, are never published. For a filled-in example, open `2025-06-01-example-role.md`.

---

## Manage your CV (no coding needed)

CV text lives in `content/cv/`. You do **not** need to open or change any code file.

**Summary and skills:** open `content/cv/profile.md` in GitHub and click the pencil icon. Change the `summary:` line and the `skills:` list (each skill starts with `- `), then commit the change.

**Education:** go to `content/cv/education/`, open `_TEMPLATE.md`, and copy its text. Click **Add file → Create new file**, name it like `2023-06-01-public-health-degree.md`, fill in `degree`, `institution`, `duration`, `date`, and `details`, change `draft` to `false`, then commit.

**Training:** do the same in `content/cv/training/`, filling in `title`, `provider`, `year`, and `date`, then change `draft` to `false` and commit.

The `date:` line only controls the order (newest first). The `duration:` and `year:` lines are the text visitors see. Files whose names start with `_` are never published; to hide an entry, change `draft:` to `true`.

**PDF:** replace `public/cv/Prakash-Subedi-CV.pdf` with your real PDF using the same filename. If you rename the file, also change `cvPdfPath` in `src/data/site.ts`.

---

## Edit the homepage sections (no coding needed)

The homepage header, introduction, "Areas of Interest" heading, and "Selected Work" heading live in `content/home/`. Open one of these files in GitHub and click the pencil icon:

| File | What you can change |
| --- | --- |
| `content/home/hero.md` | Top headline, the two paragraphs under it, and the two button labels. |
| `content/home/introduction.md` | "A little about me" section: heading, quote, paragraphs, and the "More About Me" link text. |
| `content/home/interests.md` | The small label and heading above the interest cards. |
| `content/home/portfolio.md` | The small label, heading, description, and link text above the selected projects. |

Do **not** rename these four files. Keep the `---` lines at the top and bottom. Change only the words between quotation marks. In `introduction.md`, every paragraph starts with `- `; keep that dash when adding or editing a paragraph.

---

## Add an area of interest (no coding needed)

Areas of interest are plain text files in `content/interests/`. Open `content/interests/_TEMPLATE.md`, copy all of its text, then click **Add file → Create new file** and give it a short lowercase name such as `global-health.md`.

Fill in `title` and `description`, choose one `icon` from `heart-pulse`, `bar-chart-3`, `megaphone`, or `laptop`, choose an `order` number, then change `draft` to `false` and commit. Smaller `order` numbers appear first. Files whose names start with `_` are never published.

---

## Add or edit a portfolio project (no coding needed)

Portfolio projects are plain text files in `content/portfolio/`. To edit one, open the file and click the pencil icon. To add a new one, copy `content/portfolio/_TEMPLATE.md` into a new file with a short lowercase name such as `global-health-project.md`.

The filename becomes the web address: `professional-experience.md` becomes `/portfolio/professional-experience`. Fill in `title`, `category`, `description`, `overview`, and the `keyElements` list. Every item in that list starts with `- `. Put images in `public/images/` and reference them as `/images/your-image.svg`.

`order` decides where the card appears: `1` is first, `2` is second, and so on. To take a project off the site without deleting it, change `draft` to `true`. Files whose names start with `_` are never published.

---

## Publish so push = live

One time only, in the GitHub repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.

After saving a new blog file, run these three commands in the project folder:

```bash
git add content/blog
git commit -m "Add daily blog"
git push
```

GitHub will build the site and publish it at **https://abhinash-subedi.github.io/personalwebsite/**. Pushes to `main` or `abinash/blog-site` trigger the publish.

---

## Common problems and easy fixes

| Problem | What to do |
| --- | --- |
| `npm` is not recognized | Node.js was not installed, or the terminal was opened before installing it. Install Node.js from https://nodejs.org and open a new terminal. |
| The terminal says port `3000` is already in use | Another program is using that address. Start the website with `npm run dev -- -p 3001` and open http://localhost:3001 instead. |
| The page looks strange | Hold **Ctrl + Shift + R** (or **Cmd + Shift + R** on Mac) to force the browser to reload fresh files. |
| You changed a file and nothing happened | Stop the website with **Ctrl + C**, then start it again with `npm run dev`. |
| You see "module not found" errors | Run `npm install` again in this folder, then start the website again. |
| Fonts look different or the build fails while offline | Connect to the internet and try again. The website downloads its fonts the first time it runs. |

---

## Things you might want to change later

All website words and pictures live in this folder. The most useful files are:

| What you want to change | File to open |
| --- | --- |
| Name, email address, LinkedIn link, location, CV file name, profile picture | `src/data/site.ts` |
| Homepage header text | `content/home/hero.md` |
| Homepage introduction | `content/home/introduction.md` |
| Homepage "Areas of Interest" heading | `content/home/interests.md` |
| Homepage "Selected Work" heading and description | `content/home/portfolio.md` |
| Portfolio projects | `content/portfolio/*.md` (copy `_TEMPLATE.md`) |
| Areas of interest | `content/interests/*.md` (copy `_TEMPLATE.md`) |
| Blog articles | `content/blog/*.md` (copy `_TEMPLATE.md`) |
| Health updates | `content/health-updates/*.md` (copy `_TEMPLATE.md`) |
| Work highlights | `content/experience/*.md` (copy `_TEMPLATE.md`) |
| CV summary and skills | `content/cv/profile.md` |
| CV education entries | `content/cv/education/*.md` (copy `_TEMPLATE.md`) |
| CV training entries | `content/cv/training/*.md` (copy `_TEMPLATE.md`) |
| Profile picture and other images | `public/images/` |
| The CV PDF file | `public/cv/` |

After saving a change, refresh the browser page. If something looks wrong, stop and restart the website as described above.

**Good to know:** some contact details, social links, source links, and images are still placeholders, so remember to replace them with real information before publishing the site. The contact form prepares an email for you, but it does not send messages by itself — visitors need to click **Send Message** and then press Send in their own email app.

---

## Optional: view the "finished" version

The normal `npm run dev` command is best while working. If you want to check that everything builds cleanly, you can run these two commands one after the other:

```bash
npm run build
npm run start
```

Then open http://localhost:3000 again. Press **Ctrl + C** to stop it.

---

## That's it

You now know how to run the website locally:

1. Install Node.js once.
2. Run `npm install` once.
3. Run `npm run dev` every time.
4. Open http://localhost:3000 in your browser.
5. Press **Ctrl + C** when you are done.
