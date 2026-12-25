# Zytic V2

A React and Vite website for Zytic’s software and design studio, deployed automatically via GitHub Pages at [sohailshabbir867.github.io/Zytic-V2](https://sohailshabbir867.github.io/Zytic-V2/).

## Run locally

Use a current Node.js installation and run these commands from this directory.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The preferred port is 5198. The homepage works with normal scrolling, touch, and a keyboard. Use **Play site tour** in the footer or open `/tour.html` to watch the 24-second presentation. Space pauses and resumes. Escape returns to the homepage.

## Production

```sh
npm run build
npm run preview
```

The build writes the site to `dist/`. Serve it over HTTP with clean URLs so that `/services` resolves to `/services.html`, for example. Keep `/tour.html` accessible as a separate page. The old `/solutions` link leads to `/services#agency-fit`.

## Where to edit

- `src/data/pagesContent.js` contains the original service details, agency playbooks, projects, insights and contact options.
- `src/data/homeContent.js` contains the studio description and process.
- `src/catalog.js` connects the content to artwork, contact email and calendar.
- `src/Home.jsx` and `src/Results.jsx` define the landing page and capacity estimate. The estimate uses 1.45 hours per client per week, 50 weeks per year and $35 per hour.
- `src/Pages.jsx` contains the service, work, about, contact and booking pages.
- `public/images/` contains illustrative AI-generated studio and editorial photos. The project illustrations are from the original site.
- `public/tour.js` controls the presentation. It scrolls an isolated copy of the live homepage and uses its section positions. Recheck the timing if the section order changes.

## Contact and booking

The contact form prepares a draft for `hello@zytic.studio`. A visitor reviews the draft and sends it in their own email app. The website has no email delivery backend. Booking uses Zytic's existing Cal.com calendar and requires an internet connection.

The canonical domain, project outcomes and client names come from the original Zytic content. Confirm them before publication.
