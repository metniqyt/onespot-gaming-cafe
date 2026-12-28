# ONESpot Gaming Cafe

A responsive, interactive website for ONESpot Gaming Cafe in Sagarpur, New Delhi.

## Run locally

Open `index.html` in a browser, or serve the project directory with any static file server:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Current functionality

- Responsive landing page with game-category filters, tournament cards, FAQs, and map directions.
- Original, locally bundled SVG illustrations keep the visual design available without third-party image hosting.
- Booking request drafts are validated and stored in the visitor's browser. A draft is **not** a confirmed booking; the site has no connection to live inventory or café staff.
- ONESPOT AI uses a small, local FAQ response set. It does not call an AI service.
- Sign-in, OAuth, tournament registration, and paid scrims are not enabled: no identity provider, server, database, or payment service has been configured.
- Rates, contact channels, café hours, game inventory, and tournament details are intentionally marked as unconfirmed rather than invented.

## Before launch

Connect a trusted backend for authentication, admin permissions, booking availability, registrations, and AI responses. Configure official Google/Facebook OAuth and server-side secrets there; never put provider secrets in browser code. Confirm the café's inventory, rates, hours, contact details, tournament terms, privacy policy, and age/guardian-consent requirements before publishing those claims.
