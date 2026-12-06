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