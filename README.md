# Grace Community Church — Static Website

A simple, modern, responsive static website for a Christian church, built with plain HTML, CSS, and JavaScript. No build tools, frameworks, or external dependencies required.

## Quick Start — Local Preview

1. Open the project folder in your terminal:

   ```bash
   cd grace-community-church-site
   ```

2. Start a simple local HTTP server (pick one):

   ```bash
   # Python 3 (most systems)
   python3 -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000

   # Node.js (if installed)
   npx serve .
   ```

3. Open your browser to [http://localhost:8000](http://localhost:8000).

> **Tip:** You can also simply double-click `index.html` to open it directly in your browser, though some browsers may restrict local file navigation links.

## Project Structure

```
grace-community-church-site/
├── index.html          Home page
├── about.html          About / beliefs / leadership
├── ministries.html     Ministries overview
├── sermons.html        Sermon archive / cards
├── events.html         Upcoming events
├── giving.html         Online giving (static placeholder)
├── contact.html        Contact form & details
├── README.md           This file
└── assets/
    ├── css/
    │   └── styles.css  All styles
    ├── js/
    │   └── main.js     Mobile nav, scroll-to-top, form UX
    └── images/         Placeholder for future images
```

## Pages

| Page         | Description                                                  |
| ------------ | ------------------------------------------------------------ |
| `index.html` | Home — hero, service times, mission, upcoming events, giving CTA |
| `about.html` | Mission statement, beliefs, leadership team placeholders     |
| `ministries.html` | Ministry descriptions (youth, worship, children, outreach, etc.) |
| `sermons.html`    | Sermon cards with speaker, date, and scripture references    |
| `events.html`     | Calendar of upcoming church events                           |
| `giving.html`     | Giving amounts selector, ways to give, scripture reference   |
| `contact.html`    | Contact form, address, phone, email, service hours, map placeholder |

## Customization Guide

### Branding

- **Church name:** Search for `Grace Community Church` across all HTML files and replace with your church name.
- **Colors:** Edit the CSS custom properties at the top of `assets/css/styles.css` (`:root` block).
- **Fonts:** Change `--font-heading` and `--font-body` variables.
- **Logo:** Replace the ✝ emoji in the header with an `<img>` tag pointing to your logo file.

### Content

- Replace placeholder text, names, dates, and sermon details in each HTML file.
- Add real images to `assets/images/` and update the `<img>` or `background-image` references.
- Update the contact details (address, phone, email, map embed) in `contact.html`.
- Replace the map placeholder with a Google Maps `<iframe>` embed.

### Forms & Giving

The contact form and giving section are **static placeholders only**. They do not submit data to any server. To make them functional:

- **Contact form:** Connect to a service like Formspree, Netlify Forms, or your own backend.
- **Giving:** Integrate with a giving platform (Tithe.ly, Pushpay, Subsplash, etc.).

## Accessibility

- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)
- Skip-to-content link
- ARIA labels on interactive elements
- Keyboard-navigable mobile menu (Escape to close)
- Sufficient color contrast (WCAG AA)
- Responsive text sizing

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No polyfills included.

## License

This template is provided as-is for use by any church. No attribution required.
