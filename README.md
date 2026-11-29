# Spoke & Sprocket: Responsive Business Website

A multi-section, fully responsive website for a fictional neighbourhood cycle workshop in Gurugram. It was built as **Project 1** of a Fullstack Web Development internship, using only HTML, CSS and vanilla JavaScript (no frameworks, no build step).

![Desktop view](screenshots/02-desktop-full-page.png)

## Features

- Sticky navigation bar that turns into a menu button on phones, with the link of the section on screen highlighted
- Hero section with an animated bicycle (the wheels spin up once on load)
- Live opening-hours badge ("Open now, closes at 8 pm") worked out from the visitor's clock
- Services section with a responsive card grid (CSS Grid, `auto-fit`)
- Bike rental section with category filter buttons (All, City, Mountain, Kids)
- "Reserve" buttons that fill the booking form for the chosen bike
- Booking form with client-side validation: required fields, 10-digit mobile number, email format, no past dates, character counter, success message
- Accessible by design: skip link, visible keyboard focus, labelled inputs, `aria-live` messages, `prefers-reduced-motion` respected
- Works from 320 px wide phones to large desktop screens

## Tech used

| Layer | Details |
|---|---|
| Markup | Semantic HTML5, inline SVG illustrations |
| Styling | CSS custom properties, Flexbox, Grid, media queries |
| Behaviour | Vanilla JavaScript (ES6), IntersectionObserver, DOM events |
| Fonts | Bitter and DM Sans from Google Fonts (system fonts are used if offline) |

## Project structure

```text
spoke-and-sprocket-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── favicon.svg
├── screenshots/        (preview images used in this README)
├── .gitignore
├── LICENSE
└── README.md
```

## Run it locally

No installation is needed.

1. Download or clone the repository.
2. Open `index.html` in any browser.

Optional: use the VS Code "Live Server" extension, or run `python -m http.server 8000` in the project folder and open `http://localhost:8000`.

## Publish it on GitHub

```bash
git init
git add .
git commit -m "Add responsive Spoke & Sprocket website"
git branch -M main
git remote add origin https://github.com/<your-username>/spoke-and-sprocket-website.git
git push -u origin main
```

Create the empty repository on GitHub first, and replace `<your-username>` with your own username.

### Live link with GitHub Pages

1. On GitHub open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.
4. After a minute the site is live at `https://<your-username>.github.io/spoke-and-sprocket-website/`.

## Customise it

- **Brand colours and spacing:** edit the variables at the top of `css/style.css`.
- **Services, bikes and prices:** edit the cards in `index.html`.
- **Opening hours:** edit the `HOURS` object at the top of the opening-status section in `js/main.js`, and the text in the contact section.

## Screenshots

| Mobile | Mobile menu | Form errors |
|---|---|---|
| ![Mobile](screenshots/07-mobile-home.png) | ![Menu](screenshots/09-mobile-menu-open.png) | ![Form errors](screenshots/04-form-validation-errors.png) |

More screenshots are in the `screenshots` folder: tablet layout, bike filter and form success message.

## Notes

- The business, its prices, reviews and contact details are made up for practice.
- The booking form is a front-end demo. It validates input and shows a confirmation, but it does not send data anywhere. In a later project the form is connected to an Express and MongoDB backend.

## What this project covers

Semantic HTML structure, CSS layout with Flexbox and Grid, responsive design with media queries, DOM manipulation and events, form validation, basic accessibility and Git/GitHub workflow.

## License

Released under the MIT License. See `LICENSE`.
