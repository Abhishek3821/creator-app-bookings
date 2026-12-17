# Creators.app · Sign-in and Bookings

A front-end build of the **login** and **booking** flows from the PurpleMerit Figma file, made with React and Vite. Everything runs in the browser with mock data, so there is no backend to set up.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # flow tests (Vitest + Testing Library)
npm run build    # production build in dist/
```

## Try the flows

| What | How |
| --- | --- |
| Existing user | Email `aanya@example.com`, password `Password@123` |
| New user | Any other email → create a password (8+ characters with a letter, a number and a symbol) → complete profile |
| Mobile number | "Use Mobile Number", any 10-digit Indian number, code `123456` |
| Wrong password / wrong code / weak password | Shows the error states from the design |
| Taken username | `aanya`, `creators`, `admin` or `karina` |
| Forgot password | Password screen → "Forgot password?" → "Send Reset Link" → "Check your inbox" |

After signing in you land on **Bookings**:

- **Intro** (until you save your hours once): "Set up bookings" or "Set hours & prices" opens Availability.
- **Availability**: tick days on and off, click a time block to change or remove it, "+" to add one (times already in use are greyed out), "Copy" to copy a day's hours to other days, add or remove unavailable days (the calendar warns about calls already booked on those days), booking rules, and "Save availability", which turns on only when something changed. Leaving with unsaved changes asks first.
- **Calls** (shown after the first save, or at `/bookings/calls`): fan requests with Accept, Decline (with reason, message and refund note, plus Undo) and View details (side panel), upcoming calls with a "⋯" menu to cancel, and the next call card. "View all" on the AI banner switches to brand requests.

Sign-in state (including the profile photo) and saved availability are kept in `localStorage`. Use "Sign out" from the account menu at the bottom of the sidebar to start again.

## Structure

```
src/
  auth/            one file per sign-in step (email/phone, password, create password, code, reset, profile), shared parts
  bookings/        intro, calls, request card, details panel, decline modal, availability, hours row, unavailable-days modal
  components/      modal, toast, logos
  context/         auth and bookings state (React context)
  routes.jsx       routes, with guards.jsx for sign-in checks
  dashboard/       sidebar and page layout
  data/            mock data and date helpers
  pages/           landing page (also shown blurred behind the sign-in card)
  styles/          design tokens from Figma as CSS variables
  __tests__/       flow tests
```

## Notes on matching the design

- Colours, type sizes, spacing, radii and shadows come from the Figma frames and live in `src/styles/tokens.css`.
- Fonts: Geist, Inter and Manrope (as in the file), loaded from `@fontsource`. Icons: Phosphor, the set the file uses.
- Image assets in the Figma file (logo, people photos) could not be exported, so the logo spot keeps the empty placeholder the file shows, people show their initials, and the Google and Apple marks are drawn as SVG.
- Plain CSS, no UI library.

## Deploy

`vercel.json` (Vercel) and `public/_redirects` (Render / Netlify static sites) send every route to `index.html`, so deep links like `/bookings/availability` work. Build command `npm run build`, output folder `dist`.
