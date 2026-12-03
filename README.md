# Chuka-Abafor Kosisochukwu — Data Analyst Portfolio

A one-page portfolio built with plain **HTML5, CSS3 and vanilla JavaScript**. There are no frameworks and no build step. Open `index.html` in a browser and it works.

---

## 1. Folder structure

```
portfolio/
├── index.html              ← all text content lives here
├── css/
│   └── style.css           ← all styling (colours & fonts at the top)
├── js/
│   └── script.js           ← menu, project details, contact form
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── beverage-sales.png      (not added yet, a placeholder shows)
│   │   ├── fraud-analysis.png
│   │   ├── sales-intelligence.png
│   │   ├── sales-departmental.png
│   │   └── forbes-analysis.png
│   └── documents/
│       └── CV.pdf                  (add your CV here)
└── README.md
```

To preview the site locally, double-click `index.html`.

---

## 2. Change the profile photograph

1. Save your photo as **`profile.jpg`** (a portrait shape, about 4:5, at least 800 × 1000 px).
2. Replace `assets/images/profile.jpg` with it.

The frame crops to a 4:5 shape and keeps the top of the photo, where the face is. To use a different file name, find `assets/images/profile.jpg` in `index.html` (in the **HERO** section) and change it.

---

## 3. Replace project screenshots

Each project uses one image in `assets/images/`. Replace the file and **keep the same name**, for example `fraud-analysis.png`.

- Wide screenshots work best (about 10:3 or 16:9). The card shows the top-left of the image, and the full image appears under **View Project Details**.
- If an image file is missing, the site shows a neat "Screenshot coming soon" box instead of a broken image. **The Beverage Sales Dashboard needs its screenshot.** Save it as `assets/images/beverage-sales.png`.

---

## 4. Edit project descriptions

In `index.html`, find the **PROJECTS** section. Each project is one block:

```html
<!-- ===================== PROJECT 02 — Credit Card Fraud ===================== -->
<article class="project" id="project-fraud-analysis">
  ...summary: image, title, short description, tools...
  <div class="project__details" ...>
    <section class="detail"> ... Project Overview ... </section>
    <section class="detail" data-pending> ... Business Problem ... </section>
    ...
  </div>
</article>
```

### Hidden sections (`data-pending`)

Every project has all 11 detail sections: Overview, Business Problem, Objectives, Dataset, Tools, Data Cleaning, Methodology, Key Findings, Screenshots, Recommendations and Conclusion.

A section marked **`data-pending`** is **hidden on the website**, so visitors never see placeholder text. To publish a section:

1. Replace the `[placeholder text]` with your content.
2. Delete the word `data-pending` from its `<section ...>` tag.

```html
<!-- before (hidden) -->
<section class="detail" data-pending>
  <h4 class="detail__title">Business Problem</h4>
  <p>[Describe the business question this analysis answers.]</p>
</section>

<!-- after (visible) -->
<section class="detail">
  <h4 class="detail__title">Business Problem</h4>
  <p>The bank needed to understand when and where card fraud happens most.</p>
</section>
```

- For bullet points, use `<ul><li>…</li><li>…</li></ul>`.
- To add more screenshots, add more `<img src="assets/images/your-file.png" alt="Describe the image">` lines inside the **Dashboard Screenshots** section.
- To add a new project, copy a whole `<article class="project">…</article>` block. Then give its `id`, its button's `aria-controls` and its details `id` new, matching names.

---

## 5. Edit personal information

All text is in `index.html`, with each section labelled by a comment such as `<!-- ===== ABOUT ME ===== -->`. Use your editor's search (Ctrl/Cmd + F) to find any sentence and change it.

- **Experience:** in the EXPERIENCE section, copy a `<li class="timeline__item">` block to add a role. *Please confirm the Xend Finance dates (currently "March 2022 – Present").*
- **Skills:** add or remove `<li>` items inside any `tag-list`.
- **Page title and search description:** in the `<head>` at the top of `index.html`.

---

## 6. Update social media links

Search `index.html` for these and replace every match (each appears in the hero, contact and footer sections):

| Link      | Search for                                          |
|-----------|-----------------------------------------------------|
| LinkedIn  | `linkedin.com/in/kossy-abafor-b42031154`            |
| Email     | `abaforceline098@gmail.com` (also in `js/script.js`) |
| Portfolio | `datascienceportfol.io/abaforceline098`             |
| Behance   | `behance.net/abaforkossy`                           |

---

## 7. Replace the CV

Save your CV as **`CV.pdf`** in `assets/documents/`. The "Download CV" and "Download My CV" buttons both point to this file.

> ⚠️ The CV is not included yet. Until you add it, the download buttons lead to a "not found" page.

---

## 8. Change colours and fonts

Open `css/style.css`. Everything is set in the **DESIGN TOKENS** block at the top:

```css
--color-bg:       #FFFFFF;   /* page background */
--color-bg-alt:   #F7F8FA;   /* alternate section background */
--color-text:     #171717;   /* main text */
--color-text-muted:#666666;  /* secondary text */
--color-accent:   #1F3A5F;   /* navy accent: buttons, links, numbers */
--color-border:   #E5E7EB;
--font-sans: "Manrope", "Inter", ...;
```

**To switch to Inter:** in `index.html`, change the Google Fonts link to
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap`,
then put `"Inter"` first in `--font-sans`.

---

## 9. Configure the contact form

Out of the box, **Send Message** checks the fields and then opens the visitor's email app with the message already written to you. Nothing is sent from the website itself.

To receive messages directly without the visitor's email app, connect the free service [Formspree](https://formspree.io):

1. Create a free Formspree account and click **New Form**, using your email address.
2. Copy the form endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. Open `js/script.js` and paste it at the top:
   ```js
   const FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
   ```
4. Publish the site and send yourself a test message. Formspree may ask you to confirm the first one.

The form already includes Formspree's spam trap field (`_gotcha`).

---

## 10. Publish with GitHub Pages

1. Create a free account at [github.com](https://github.com).
2. Click **New repository** and name it `portfolio`, or `yourusername.github.io` if you want the site at the root address. Set it to **Public**.
3. Click **uploading an existing file**. Drag in the **contents** of this `portfolio` folder (`index.html`, `css`, `js`, `assets`, `README.md`) and click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then click **Save**.
5. After a minute or two, your site is live at
   `https://yourusername.github.io/portfolio/`.

**After publishing:** in `index.html`, replace `YOUR-SITE-URL` in the two `og:` lines near the top with your live address. This lets LinkedIn and WhatsApp show your photo in link previews.

To update the site later, upload the changed files to the repository again. GitHub Pages republishes automatically.
