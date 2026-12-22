# Atul Sah — Portfolio

A static portfolio site: one `index.html` with no build step, ready for GitHub Pages.

## Folder structure
```
index.html                     <- the whole site; edit the SITE object at the top
images/profile.jpg             <- your photo (square, about 600x600)
images/projects/               <- project screenshots
docs/Atul_Sah_Resume.pdf       <- your resume
docs/                          <- manuals, sample reports and other PDFs
contact-form-apps-script.gs    <- optional contact form backend (Google Sheet)
```

## Adding or updating a project
Edit the `projects` list in `index.html`:
```js
{ title: "...", category: "ERPNext",   // ERPNext | MIS & Reports | Automation | Documents
  summary: "...", tags: ["ERPNext"], role: "...", duration: "2026",
  problem: "...", solution: "...", result: "...",
  cover: "images/projects/xyz-1.png",
  images: ["images/projects/xyz-2.png", "images/projects/xyz-3.png"],
  video: "https://youtu.be/....",            // YouTube or Loom
  docs: [{ name: "User Manual", url: "docs/xyz-manual.pdf" }],
  demo: "https://...", repo: "https://github.com/Atulsah/...",
  confidential: false, featured: true }
```
Anything you leave empty (`""` or `[]`) is hidden automatically.

## Hosting on GitHub Pages
1. On GitHub, create a new **public** repository named `atulsah.github.io`.
2. Upload every file and folder from this zip, keeping the same folder structure, and commit.
3. Go to Settings > Pages > Source: **Deploy from a branch** > `main` / `(root)` > Save.
4. After 1–2 minutes the site is live at https://atulsah.github.io
