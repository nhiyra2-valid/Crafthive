# CraftHive practice website

A multi-page website built as a practice project, inspired by the layout and sections of a local framing studio website. It is **not** the official CraftHive website, and all images are simple placeholders drawn for this project.

## Pages

- `index.html`: home
- `about.html`: about the studio
- `services.html`: services, frame preview tool and FAQ
- `gallery.html`: gallery with a category filter
- `contact.html`: contact form and opening hours

## What it uses

- Semantic HTML, alt text on every image, and labelled form inputs
- One external stylesheet (`css/style.css`) with CSS variables
- Flexbox for the header and Grid for the cards and page layouts
- A mobile-first layout that adapts at 600px and 900px
- JavaScript (`js/script.js`):
  1. Mobile menu toggle
  2. Light and dark theme, saved with `localStorage`
  3. Gallery filter
  4. Contact form validation
  5. Frame preview tool (shows a chosen photo inside a frame)

## Run it locally

Open `index.html` in a browser. No install is needed.

## Things to change before publishing

- `js/script.js`: change `CONTACT_EMAIL` to a real email address
- `contact.html`: replace the placeholder WhatsApp number
- `images/`: swap the placeholder SVGs for your own photos (keep the `alt` text accurate)

## Publish with GitHub Pages

1. Create a new repository on GitHub and upload these files (keep the folders).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and the `/ (root)` folder, then save.
4. After a minute, your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
