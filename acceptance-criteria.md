# Acceptance Criteria

### Feature: Customer Accounts
US1: Create an account
- AC1.1: Given I am on `account.html`, when I submit a valid name, email, and password, then my account is saved and my profile appears.
- AC1.2: Given an email is already registered, when I submit the sign-up form with that email, then "Email already registered." appears and registration is blocked.
- AC1.3: Given I leave any sign-up field blank, when I click "Sign Up", then submission is blocked and missing fields are highlighted.

US2: Log in to account
- AC2.1: Given I enter a registered email and matching password, when I click "Log In", then my profile view appears with my name and email.
- AC2.2: Given I enter an invalid email or wrong password, when I click "Log In", then "Invalid email or password." appears and login is blocked.

US3: Log out of account
- AC3.1: Given I am logged in on `account.html`, when I click "Log Out", then my session ends and the Log In and Sign Up forms reappear.
- AC3.2: Given I am not logged in, when I open `account.html`, then no profile details or "Log Out" button are shown.

### Feature: Filterable Artwork Gallery
US1: View premade drawings
- AC1.1: Given I open `gallery.html`, when it loads, then I see each drawing's image, title, medium, and price.
- AC1.2: Given no drawings exist, when I open `gallery.html`, then I see "No drawings found."

US2: Filter gallery
- AC2.1: Given I am on `gallery.html`, when I click "Charcoal" or "Graphite", then only drawings of that medium appear.
- AC2.2: Given a filter has no matches, when active, then I see "No drawings found." and clicking "All" shows all drawings again.

US3: View details and buy
- AC3.1: Given I click a drawing card, when the modal opens, then I see its size, description, price, and a "Buy Now" button.
- AC3.2: Given the modal is open, when I click "Buy Now", then the drawing is marked as purchased and a confirmation message shows.
- AC3.3: Given the modal is open, when I click "×" or outside the box, then the modal closes without purchasing.

### Feature: Custom Portrait Commission Form
US1: Select medium and size
- AC1.1: Given I am on `commission.html`, when I pick a medium and paper size, then the estimated price updates automatically.
- AC1.2: Given no size is picked yet, when the page loads, then it displays "Select a size to see price."

US2: Preview reference photo
- AC2.1: Given I upload a `.jpg`, `.png`, or `.webp` file, when selected, then a thumbnail preview appears on screen.
- AC2.2: Given I upload a non-image file (like `.pdf`), when selected, then an error message appears and no preview shows.

US3: Submit commission request
- AC3.1: Given I fill in all required fields, when I click "Submit Request", then a confirmation summary appears.
- AC3.2: Given I leave name or email blank, when I click "Submit Request", then submission is blocked and missing fields are highlighted.

### Feature: Navigation & Responsiveness
US1: Use navigation bar
- AC1.1: Given I am on any page, when I click a navbar link, then that page opens and its link is highlighted.
- AC1.2: Given I am on `index.html`, when I look at the navbar, then all five links (`Home`, `Gallery`, `Commission`, `About`, `Account`) are visible and clickable.

US2: Read About page
- AC2.1: Given I open `about.html`, when it loads, then I see the artist's background, portrait process, and contact details.
- AC2.2: Given I am on `index.html`, when I click the main CTA button, then it takes me to the Gallery or Commission page.

US3: Mobile responsiveness
- AC3.1: Given I view any page on a 375px phone screen, when it loads, then there is no sideways scrolling.
- AC3.2: Given I view `gallery.html`, `commission.html`, or `account.html` on a phone, when I scroll, then cards and inputs stack in one column.