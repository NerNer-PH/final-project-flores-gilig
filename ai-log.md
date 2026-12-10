# AI Log

## Entry 1: Dec 6, 2026
- **User story:** Navigation & Responsiveness — US1: Use navigation bar & US3: Mobile responsiveness
- **What I asked:** Asked for a build plan and the starter code for `index.html`, `styles.css`, and `about.html` with a dark theme and mobile layout.
- **What the AI suggested:** A 4-step plan and starter HTML/CSS using semantic tags (`<header>`, `<nav>`, `<main>`), `aria-current="page"` for active link highlights, `box-sizing: border-box`, and `flex-wrap` for 375px phone screens.
- **What I changed or rejected, and why:** Kept the `#192126` dark theme and navbar structure as given because all 5 links matched my plan and had valid `aria-label` and `aria-current` attributes.
- **How I tested it:** Checked `index.html` in Chrome DevTools at 375px width. Navigation US1 AC1.1, AC1.2 (all 5 links visible, Home highlighted) and US3 AC3.1 (no sideways scrolling) passed.
- **What I learned:** How `box-sizing: border-box` and `flex-wrap: wrap` prevent elements from overflowing off a narrow 375px phone screen.

## Entry 2: Dec 6, 2026
- **User story:** Navigation & Responsiveness — US2: Read About page
- **What I asked:** Asked for the HTML and CSS to add the Portrait Process and Contact Details sections to `about.html`.
- **What the AI suggested:** Two `<section class="about-section">` blocks using an `<ol>` list for the 3-step portrait process, a `mailto:` link for contact details, and `.about-section` / `.text-link` CSS rules with `padding-left: 1.25rem`.
- **What I changed or rejected, and why:** Kept the `<ol>` structure and `padding-left: 1.25rem` rule so the numbered steps stay inside the container on mobile screens, and checked that the email link had clear contrast on `#192126`.
- **How I tested it:** Opened `about.html` in Chrome DevTools at 375px width. Navigation US2 AC2.1 (artist background, portrait process, and contact details visible) and US3 AC3.1 (no horizontal scroll) both passed.
- **What I learned:** Adding `padding-left` to `<ol>` lists prevents list numbers from getting cut off on narrow phone screens.

## Entry 3: Dec 6, 2026
- **User story:** Customer Accounts — US3: Log out / Session view (initial account layout & view toggle)
- **What I asked:** Asked for the HTML skeleton for `account.html`, form styles in `styles.css`, and the initial `script.js` logic to show or hide the customer profile view.
- **What the AI suggested:** Built `account.html` with a hidden `#profile-section` and `#auth-forms` grid layout, added `.card` and `.input-error` CSS rules, and wrote `updateAccountView()` in `script.js` inside an `if (signupForm)` page guard using `localStorage`.
- **What I changed or rejected, and why:** Kept the `if (signupForm)` guard and `novalidate` form attributes so `script.js` runs safely across all pages and lets us handle custom field validation in JavaScript.
- **How I tested it:** Opened `account.html` in the browser and verified Customer Accounts US3 AC3.2 (when not logged in, no profile details or "Log Out" button show) and Navigation US3 AC3.2 (forms stack into one column at 375px).
- **What I learned:** Wrapping page-specific code inside `if (element)` prevents `null` reference errors when sharing one `script.js` file across multiple HTML pages.

## Entry 4: Dec 6, 2026
- **User story:** Customer Accounts — US1: Create a customer account, US2: Log in to an existing account, US3: Log out
- **What I asked:** Asked for Sign Up, Log In, and Log Out handlers in `script.js`, and later asked to restructure `account.html` into a single centered Login/Signup tabbed card while keeping our `#192126` dark theme.
- **What the AI suggested:** Added `localStorage` registration, duplicate-email checks, blank-field validation, login authentication, logout session removal, and `showAuthTab()` tab switching inside a centered `.auth-box` card.
- **What I changed or rejected, and why:** Replaced the two-column form layout with a single tabbed Login/Signup card so the page is cleaner on mobile, while omitting "Forgot password?" since there is no email backend.
- **How I tested it:** Tested all Customer Accounts acceptance criteria in the browser (AC1.1–AC1.3, AC2.1–AC2.2, AC3.1–AC3.2) and checked mobile responsiveness at 375px width — all passed.
- **What I learned:** Keeping the same form and input IDs when refactoring HTML lets existing JavaScript validation and `localStorage` logic continue working without rewriting everything.

## Entry 5: Dec 6, 2026
- **User story:** Filterable Artwork Gallery — US1: Filter drawings by medium, US2: View artwork details, US3: Purchase a premade drawing
- **What I asked:** Asked for the HTML structure for `gallery.html`, gallery/modal styles in `styles.css`, and JavaScript logic in `script.js` to filter artworks, display a detail modal, and record orders.
- **What the AI suggested:** Built `gallery.html` with `All`, `Charcoal`, and `Graphite` filter buttons, a `#gallery-empty` fallback message, a responsive `.grid-layout`, and an HTML5 `<dialog id="artwork-modal">` wired up via event delegation and `localStorage`.
- **What I changed or rejected, and why:** Used native `<dialog>` with `showModal()` instead of building a custom overlay div so keyboard `Esc` closing and backdrop dimming work out of the box.
- **How I tested it:** Tested filtering by `All`, `Charcoal`, and `Graphite` (US1), opening/closing the detail modal on cards (US2), placing an order inside the modal and checking `localStorage` (US3), and verified single-column card stacking at 375px width — all passed.
- **What I learned:** Using event delegation (`e.target.closest("button[data-id]")`) on the parent `#gallery-grid` handles clicks cleanly even after the cards are re-rendered by a filter button.

## Entry 6 — Commission Form, Peso Pricing & Auth Flow Refinement
- **What we built:** Built `commission.html` with live Philippine Peso (`₱`) price calculation (`8x10`, `11x14`, `16x20`, and `5–36 in` custom dimensions), medium add-ons (`Graphite`, `Charcoal`, `Mixed`), logged-in user auto-fill, reference photo type validation/preview (`.jpg`, `.png`, `.webp`), and `localStorage` submission (`charcoalia_commissions`).
- **Updates & fixes:** Updated premade gallery prices in `script.js` from `$` to `₱` for currency consistency, restored `account.html` with matching `.auth-tab` classes after an accidental overwrite, and updated the authentication flow so sign-up switches to the Log In tab and successful login redirects to `index.html`.
- **Verification:** Tested all 10 Acceptance Criteria across desktop and `375px` mobile screens—all checks passed.

## Entry 7 — CSS Cleanup & Unified Sticky Footer
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Reviewed partner updates to `index.html` and `styles.css`.
  - Removed duplicate `.hero h1` and `.grid-layout .card` rules in `styles.css`.
  - Updated `body` (`display: flex; flex-direction: column; min-height: 100vh`) and `.container` (`flex: 1; width: 100%`) so the footer stays pinned to the bottom on short pages.
  - Added `<footer class="site-footer">` to `gallery.html`, `commission.html`, `about.html`, and `account.html`.
- **Verification:** Tested all 5 pages on desktop and `375px` mobile width; confirmed the footer aligns cleanly at the bottom with no layout shifts.

## Entry 9 — Artist Studio Dashboard
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Moved starter artworks into `DEFAULT_DRAWINGS` and `getDrawings()` in `script.js` backed by `localStorage` (`charcoalia_drawings`).
  - Added `#artist-dashboard` to `account.html`, visible only when logged in as `hello@charcoalia.art`.
  - Implemented Add and Delete controls for premade gallery drawings and Accept/Decline status updates for incoming commission requests.
- **Verification:** Tested adding/deleting drawings (confirming `gallery.html` updates), accepting/declining commission requests, and checked responsiveness at `375px`.

## Entry 12 — Account Activity Layout Polish
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Wrapped `#customer-activity` in a `.card` container in `account.html` and added `margin-bottom` spacing and inner card contrast in `styles.css`.
- **Verification:** Checked visual alignment and card contrast on desktop and `375px` mobile viewports.

# AI Log

## Entry 1: Dec 6, 2026
- **User story:** Navigation & Responsiveness — US1: Use navigation bar & US3: Mobile responsiveness
- **What I asked:** Asked for a build plan and the starter code for `index.html`, `styles.css`, and `about.html` with a dark theme and mobile layout.
- **What the AI suggested:** A 4-step plan and starter HTML/CSS using semantic tags (`<header>`, `<nav>`, `<main>`), `aria-current="page"` for active link highlights, `box-sizing: border-box`, and `flex-wrap` for 375px phone screens.
- **What I changed or rejected, and why:** Kept the `#192126` dark theme and navbar structure as given because all 5 links matched my plan and had valid `aria-label` and `aria-current` attributes.
- **How I tested it:** Checked `index.html` in Chrome DevTools at 375px width. Navigation US1 AC1.1, AC1.2 (all 5 links visible, Home highlighted) and US3 AC3.1 (no sideways scrolling) passed.
- **What I learned:** How `box-sizing: border-box` and `flex-wrap: wrap` prevent elements from overflowing off a narrow 375px phone screen.

## Entry 2: Dec 6, 2026
- **User story:** Navigation & Responsiveness — US2: Read About page
- **What I asked:** Asked for the HTML and CSS to add the Portrait Process and Contact Details sections to `about.html`.
- **What the AI suggested:** Two `<section class="about-section">` blocks using an `<ol>` list for the 3-step portrait process, a `mailto:` link for contact details, and `.about-section` / `.text-link` CSS rules with `padding-left: 1.25rem`.
- **What I changed or rejected, and why:** Kept the `<ol>` structure and `padding-left: 1.25rem` rule so the numbered steps stay inside the container on mobile screens, and checked that the email link had clear contrast on `#192126`.
- **How I tested it:** Opened `about.html` in Chrome DevTools at 375px width. Navigation US2 AC2.1 (artist background, portrait process, and contact details visible) and US3 AC3.1 (no horizontal scroll) both passed.
- **What I learned:** Adding `padding-left` to `<ol>` lists prevents list numbers from getting cut off on narrow phone screens.

## Entry 3: Dec 6, 2026
- **User story:** Customer Accounts — US3: Log out / Session view (initial account layout & view toggle)
- **What I asked:** Asked for the HTML skeleton for `account.html`, form styles in `styles.css`, and the initial `script.js` logic to show or hide the customer profile view.
- **What the AI suggested:** Built `account.html` with a hidden `#profile-section` and `#auth-forms` grid layout, added `.card` and `.input-error` CSS rules, and wrote `updateAccountView()` in `script.js` inside an `if (signupForm)` page guard using `localStorage`.
- **What I changed or rejected, and why:** Kept the `if (signupForm)` guard and `novalidate` form attributes so `script.js` runs safely across all pages and lets us handle custom field validation in JavaScript.
- **How I tested it:** Opened `account.html` in the browser and verified Customer Accounts US3 AC3.2 (when not logged in, no profile details or "Log Out" button show) and Navigation US3 AC3.2 (forms stack into one column at 375px).
- **What I learned:** Wrapping page-specific code inside `if (element)` prevents `null` reference errors when sharing one `script.js` file across multiple HTML pages.

## Entry 4: Dec 6, 2026
- **User story:** Customer Accounts — US1: Create a customer account, US2: Log in to an existing account, US3: Log out
- **What I asked:** Asked for Sign Up, Log In, and Log Out handlers in `script.js`, and later asked to restructure `account.html` into a single centered Login/Signup tabbed card while keeping our `#192126` dark theme.
- **What the AI suggested:** Added `localStorage` registration, duplicate-email checks, blank-field validation, login authentication, logout session removal, and `showAuthTab()` tab switching inside a centered `.auth-box` card.
- **What I changed or rejected, and why:** Replaced the two-column form layout with a single tabbed Login/Signup card so the page is cleaner on mobile, while omitting "Forgot password?" since there is no email backend.
- **How I tested it:** Tested all Customer Accounts acceptance criteria in the browser (AC1.1–AC1.3, AC2.1–AC2.2, AC3.1–AC3.2) and checked mobile responsiveness at 375px width — all passed.
- **What I learned:** Keeping the same form and input IDs when refactoring HTML lets existing JavaScript validation and `localStorage` logic continue working without rewriting everything.

## Entry 5: Dec 6, 2026
- **User story:** Filterable Artwork Gallery — US1: Filter drawings by medium, US2: View artwork details, US3: Purchase a premade drawing
- **What I asked:** Asked for the HTML structure for `gallery.html`, gallery/modal styles in `styles.css`, and JavaScript logic in `script.js` to filter artworks, display a detail modal, and record orders.
- **What the AI suggested:** Built `gallery.html` with `All`, `Charcoal`, and `Graphite` filter buttons, a `#gallery-empty` fallback message, a responsive `.grid-layout`, and an HTML5 `<dialog id="artwork-modal">` wired up via event delegation and `localStorage`.
- **What I changed or rejected, and why:** Used native `<dialog>` with `showModal()` instead of building a custom overlay div so keyboard `Esc` closing and backdrop dimming work out of the box.
- **How I tested it:** Tested filtering by `All`, `Charcoal`, and `Graphite` (US1), opening/closing the detail modal on cards (US2), placing an order inside the modal and checking `localStorage` (US3), and verified single-column card stacking at 375px width — all passed.
- **What I learned:** Using event delegation (`e.target.closest("button[data-id]")`) on the parent `#gallery-grid` handles clicks cleanly even after the cards are re-rendered by a filter button.

## Entry 6 — Commission Form, Peso Pricing & Auth Flow Refinement
- **What we built:** Built `commission.html` with live Philippine Peso (`₱`) price calculation (`8x10`, `11x14`, `16x20`, and `5–36 in` custom dimensions), medium add-ons (`Graphite`, `Charcoal`, `Mixed`), logged-in user auto-fill, reference photo type validation/preview (`.jpg`, `.png`, `.webp`), and `localStorage` submission (`charcoalia_commissions`).
- **Updates & fixes:** Updated premade gallery prices in `script.js` from `$` to `₱` for currency consistency, restored `account.html` with matching `.auth-tab` classes after an accidental overwrite, and updated the authentication flow so sign-up switches to the Log In tab and successful login redirects to `index.html`.
- **Verification:** Tested all 10 Acceptance Criteria across desktop and `375px` mobile screens—all checks passed.

## Entry 7 — CSS Cleanup & Unified Sticky Footer
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Reviewed partner updates to `index.html` and `styles.css`.
  - Removed duplicate `.hero h1` and `.grid-layout .card` rules in `styles.css`.
  - Updated `body` (`display: flex; flex-direction: column; min-height: 100vh`) and `.container` (`flex: 1; width: 100%`) so the footer stays pinned to the bottom on short pages.
  - Added `<footer class="site-footer">` to `gallery.html`, `commission.html`, `about.html`, and `account.html`.
- **Verification:** Tested all 5 pages on desktop and `375px` mobile width; confirmed the footer aligns cleanly at the bottom with no layout shifts.

## Entry 9 — Artist Studio Dashboard
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Moved starter artworks into `DEFAULT_DRAWINGS` and `getDrawings()` in `script.js` backed by `localStorage` (`charcoalia_drawings`).
  - Added `#artist-dashboard` to `account.html`, visible only when logged in as `hello@charcoalia.art`.
  - Implemented Add and Delete controls for premade gallery drawings and Accept/Decline status updates for incoming commission requests.
- **Verification:** Tested adding/deleting drawings (confirming `gallery.html` updates), accepting/declining commission requests, and checked responsiveness at `375px`.

## Entry 12 — Account Activity Layout Polish
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Wrapped `#customer-activity` in a `.card` container in `account.html` and added `margin-bottom` spacing and inner card contrast in `styles.css`.
- **Verification:** Checked visual alignment and card contrast on desktop and `375px` mobile viewports.

## Entry 13 — Studio Dashboard Enhancements, Gallery Controls & Order Management
- **Date:** December 10, 2026
- **Developer:** Reigner John Flores
- **What we did:**
  - Added `ensureAdminAccount()` in `script.js` to automatically initialize the `charcoalia@gmail.com` artist account on first load and disabled gallery purchases for artist accounts.
  - Updated `gallery.html` and `script.js` with live title search, low-to-high/high-to-low price sorting, a `#gallery-notice` purchase banner, automatic modal closure on purchase, and a `Sold` badge state.
  - Extended `account.html` and `script.js` so the artist can toggle studio slot availability, edit/relist/delete premade drawings, and hide declined requests from the active admin queue, while customers can cancel pending commission requests or purchased orders with live cross-tab sync via the `storage` event.
  - Added subject-count and glass framing price modifiers to `commission.html` and fixed `.card.about-section` vertical margin consistency in `styles.css`.
- **Verification:** Tested admin login (`charcoalia@gmail.com`), slot availability updates across `index.html` and `commission.html`, gallery search/sort/purchase notifications, customer order/commission cancellation, artist relisting/declining, and responsive layout spacing on `about.html`.







