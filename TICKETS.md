# Heel To Toe – Tickets
# Agata Świrska, Jane Munywoki

A ticket is one small, testable piece of work. Each ticket says **what** needs doing, **why**, and **how we know it's done** (acceptance criteria). Move a ticket from *To do* → *In progress* → *Done* as you work, and put the ticket ID in your commit message (e.g. `HTT-03: add scroll-margin to sections`).

**Priority:** High = broken or hurts users · Medium = clear improvement · Low = nice to have
**Size:** S = under 1 hour · M = a few hours · L = a day or more
**Owner:** AS = Agata Świrska · JM = Jane Munywoki

> All tickets below were done on 1 December 2026. Fill in the Owner column with who checked/presents each one. New ideas? Add them as HTT-16, HTT-17… with status *To do*.

---

## Board

| ID | Title | Type | Priority | Size | Owner | Status |
|----|-------|------|----------|------|-------|--------|
| HTT-01 | Services section with prices (user story) | Feature | High | M | AS + JM | Done |
| HTT-02 | Stop dark-mode flash on page load | Bug | High | S | | Done |
| HTT-03 | Section headings hidden under sticky header | Bug | High | S | | Done |
| HTT-04 | Focus ring invisible on contact section in dark mode | Bug / A11y | High | S | | Done |
| HTT-05 | Make the theme button's label and state agree | A11y | Medium | S | | Done |
| HTT-06 | Respect "reduce motion" for smooth scrolling | A11y | Medium | S | | Done |
| HTT-07 | Remove duplicated CSS from index.html | Refactor | Medium | S | | Done |
| HTT-08 | Booking form with photo upload | Feature | Medium | L | | Done |
| HTT-09 | Mobile navigation (hamburger menu) | Feature | Medium | M | | Done |
| HTT-10 | Price list per service | Content | Medium | M | | Done |
| HTT-11 | Customer reviews section | Content | Low | M | | Done |
| HTT-12 | FAQ section | Content | Low | S | | Done |
| HTT-13 | Map and directions in contact section | Feature | Low | S | | Done |
| HTT-14 | Shrink the logo files | Performance | Low | S | | Done |
| HTT-15 | Social sharing preview (Open Graph) | SEO | Low | S | | Done |
| HTT-16 | Add a descriptive line next to the brand name | Branding | High | S | | Done |
| HTT-17 | Stronger text contrast for taupe text | A11y | Medium | S | | Done |
| HTT-18 | Key facts easy to find | Content | High | S | | Done |
| HTT-19 | Show who is behind the workshop | Content | High | M | | Done |
| HTT-20 | Clearer first screen | Content | Medium | S | | Done |
| HTT-21 | Logo too small to read on mobile | Design | Medium | S | | Done |
| HTT-22 | Indexing metadata (robots, canonical) | SEO | Low | S | | Done |
| HTT-23 | Reduce layout shift while fonts load | Performance | Low | S | | To do |
| HTT-24 | Contact section: text left, logo right | Design | Low | S | | Done |
| HTT-25 | Old stylesheet loaded on tablet | Bug | High | S | | Done |

---

## Tickets

### HTT-01 – Services section with prices ✅
**User story:** As a person who does not want to buy new shoes, I want to see which shoe services are offered (repair, cleaning, insoles), so that I can decide where to take my damaged or worn shoes.

**Acceptance criteria**
- [x] The services section lists each service with a short description.
- [x] Each service shows a minimum price or price range.
- [x] The section can be reached from the main navigation.

---

### HTT-02 – Stop dark-mode flash on page load ✅
**Problem:** `script.js` is loaded with `defer`, so the theme is applied only after the page has been drawn. Users who chose dark mode see a bright cream page flash for a moment first.

**Fix idea:** Move the "read saved theme and set `data-theme`" part into a tiny `<script>` at the top of `<head>`, before any CSS. Keep the button logic in `script.js`. Wrap `localStorage` in `try/catch` (it can throw in private browsing).

**Acceptance criteria**
- [x] With dark mode saved, reloading the page shows no light flash.
- [x] The page still works if `localStorage` is blocked.

---

### HTT-03 – Section headings hidden under sticky header ✅
**Problem:** Clicking "Services", "How it works" etc. scrolls the section to the very top, where the sticky header covers the heading.

**Fix idea:** `main > section { scroll-margin-top: 6rem; }` (adjust to header height).

**Acceptance criteria**
- [x] Every nav link lands with the section heading fully visible, on desktop and mobile.

---

### HTT-04 – Focus ring invisible on contact section in dark mode ✅
**Problem:** In dark mode the contact section background is cream (`#F5EDE3`) and the focus outline is `#C0A995`. Contrast is about 1.9:1; WCAG asks for at least 3:1, so keyboard users can't see where they are.

**Fix idea:** Give links/buttons inside `.contact` their own outline colour, e.g. `var(--background)` or `var(--accent)`.

**Acceptance criteria**
- [x] Tabbing through the contact section shows a clearly visible focus ring in both themes (≥ 3:1).

---

### HTT-05 – Make the theme button's label and state agree ✅
**Problem:** The button changes its text ("Dark mode" ↔ "Light mode") *and* toggles `aria-pressed`. A screen reader then announces "Light mode, pressed", which is confusing.

**Fix idea:** Pick one: keep the label fixed as "Dark mode" and use `aria-pressed`, **or** keep the changing label and remove `aria-pressed`.

**Acceptance criteria**
- [x] A screen reader announces the button in a way that matches what clicking it does.

---

### HTT-06 – Respect "reduce motion" for smooth scrolling ✅
**Problem:** `scroll-behavior: smooth` is always on, even for people who have asked their system for reduced motion.

**Fix idea:** Move `scroll-behavior: smooth` inside `@media (prefers-reduced-motion: no-preference)`.

**Acceptance criteria**
- [x] With "reduce motion" on, nav links jump instantly.

---

### HTT-07 – Remove duplicated CSS from index.html ✅
**Problem:** The `<style>` block in `index.html` repeats about 120 lines that are already in `style.css` (colours, header, hero, buttons). Changing a colour means editing two places.

**Fix idea:** Either load `style.css` normally (`<link rel="stylesheet">`) and delete the inline block, or keep only the smallest "above the fold" rules inline and add a comment explaining why.

**Acceptance criteria**
- [x] Each colour variable is defined in one place only.
- [x] The page looks the same as before.

---

### HTT-08 – Booking form with photo upload ✅
**User story:** As a customer, I want to send a photo of my damaged shoes and pick a drop-off day, so that I get a price before I come to the workshop.

This is the main promise in the README ("customer can send a photo… and book a visit ahead of time"), but right now the page only offers an email link. "How it works – Book online" also suggests a form.

**Acceptance criteria**
- [x] Form fields: name, email or phone, service (select), short description, photo (`<input type="file" accept="image/*">`), preferred drop-off date.
- [x] Every field has a visible `<label>`; required fields are marked.
- [x] Empty or invalid fields show a clear error message.
- [x] After sending, a "Thank you, we'll reply within one working day" message appears (a fake submit is OK for the school project).

---

### HTT-09 – Mobile navigation (hamburger menu) ✅
**Problem:** On narrow phones the logo, four nav links and the theme button wrap onto several lines, so the sticky header takes up a big part of the screen.

**Acceptance criteria**
- [x] Below 760px the links collapse behind a "Menu" button.
- [x] The button uses `aria-expanded` and works with the keyboard.
- [x] Choosing a link closes the menu.

---

### HTT-10 – Price list per service ✅
**Problem:** The user story mentions stretching and custom insoles separately, but they share one "Fit and comfort" card with one "from" price. Customers want to know e.g. how much a new heel tip costs.

**Acceptance criteria**
- [x] Each card has a short list (e.g. "Heel tips – 40 zł", "Full resole – 120–180 zł").
- [x] A note explains that the final price is confirmed after seeing the shoes / photo.

---

### HTT-11 – Customer reviews section ✅
**Acceptance criteria**
- [x] 2–3 short reviews with first name and type of repair.
- [x] Clearly marked as sample content (this is a school project, so no invented "real" customers).

---

### HTT-12 – FAQ section ✅
**Acceptance criteria**
- [x] 4–6 questions using `<details>`/`<summary>` (e.g. "Can you fix sneakers?", "Do I pay before or after?", "What if the shoe can't be repaired?").

---

### HTT-13 – Map and directions in contact section ✅
**Acceptance criteria**
- [x] A "Get directions" link opens the address in Google Maps / OpenStreetMap.
- [x] Optional: embedded map with a `title` attribute.

---

### HTT-14 – Shrink the logo files ✅
**Problem:** Each logo SVG is ~17 KB, mostly an embedded C2PA metadata block, not the drawing itself.

**Fix idea:** Remove the `<metadata>…</metadata>` block (or run the file through SVGOMG).

**Acceptance criteria**
- [x] Logos look the same and are noticeably smaller.

---

### HTT-15 – Social sharing preview (Open Graph) ✅
**Acceptance criteria**
- [x] Add `og:title`, `og:description`, `og:image` meta tags.
- [x] Sharing the link in a chat app shows a title, text and image.

---

## Review round 1 – 1 December 2026

Five classmates reviewed the site (desktop, iPad and two phones). Most scores were 8–10. These comments led to new tickets:

| Question | What reviewers said | Ticket |
|----------|---------------------|--------|
| A01, A03 – Does the name show what the site offers? | Catchy and easy to say, but it doesn't mention repair. One reviewer thought of a foot doctor or beauty clinic first. | HTT-16 (we keep the name and add a short line under it) |
| A08 – Does a descriptive line explain the product? | Gives a good idea, but could explain the purpose more clearly. | HTT-16, HTT-20 |
| C01 – Does the first screen explain the offer and who it's for? | Good impression, but the purpose could be clearer. | HTT-20 |
| U01 – Could you complete the main task? | "Book a repair" opened the email app. A form on the website would be better. | HTT-08 (already done in the new version) |
| C04 – Can you check who is behind the offer? | No owner name; unclear who runs it (scores 1 and 6). | HTT-19 |
| C06 – Can you find a specific fact on the page? | One reviewer had trouble finding information and had to ask a colleague. | HTT-18 |
| D02, W02 – Is the text readable against the background? | Mostly good; some elements could have better contrast. | HTT-17 |
| D03 – Do visuals stay sharp on mobile? | The logo is very small and its text is hard to read on a phone. | HTT-21 |
| T03 – Indexing settings and metadata | Consistent, with some room for improvement. | HTT-22 |
| V02 – Layout shifts while loading | Small, could be slightly improved. | HTT-23 |

Praised and kept as they are: colours and shoe theme, dark mode, prices, simple language, "Back to top" link, navigation and headings.

---

### HTT-16 – Add a descriptive line next to the brand name ✅
**Feedback:** The name "Heel To Toe" is easy to say and remember, but it doesn't say *repair*. Some people think of feet, not shoes. We are keeping the name.

**Acceptance criteria**
- [x] "Shoe repair & care" is shown under the name in the header on all screen sizes.
- [x] The page title, footer and link preview also say what the business does.

---

### HTT-17 – Stronger text contrast for taupe text ✅
**Feedback:** "Some elements could have better contrast."

**Fix:** The light-mode taupe (`--secondary`) went from `#756255` (5:1) to `#5E4C40` (7:1). This makes prices, hints, step numbers and the tagline darker and easier to read. Dark mode was already 8:1.

**Acceptance criteria**
- [x] All text in both themes has a contrast of at least 4.5:1. The taupe text now reaches 7:1.

---

### HTT-18 – Key facts easy to find ✅
**Feedback:** One reviewer couldn't find a specific fact on the long page.

**Acceptance criteria**
- [x] Opening hours, address, how long repairs take and the student discount are shown in a box right under the hero.
- [x] The menu has "Contact" and "About us" links.

---

### HTT-19 – Show who is behind the workshop ✅
**Feedback:** "There's no name of the owner"; who made the product should be clearer.

**Acceptance criteria**
- [x] New "About us" section with the owner's name, background and workshop address. The owner is a sample person, clearly marked as placeholder content.
- [x] The "Why Heel To Toe?" points are in the same section. "Clear prices" links to the price list so visitors can check that claim.
- [x] The footer says who made the website.

---

### HTT-20 – Clearer first screen ✅
**Feedback:** The first screen could explain the purpose more clearly.

**Acceptance criteria**
- [x] A label above the heading: "Shoe repair workshop in Szczecin".
- [x] The intro text says who the service is for ("anyone who would rather fix their shoes than buy new ones") and lists the services.

---

### HTT-21 – Logo too small to read on mobile ✅
**Feedback:** "Logo is really small and text on the logo is very hard to read."

**Fix:** The header logo is bigger (56 → 64 px on desktop, 44 → 52 px on phones), and the contact section logo went from 160 to 200 px. The words curved around a round logo can never be fully readable at icon size, so the name is always written in full next to it.

**Acceptance criteria**
- [x] Logo is larger on all screen sizes, and the header still fits on one line on a 375 px phone.

---

### HTT-22 – Indexing metadata ✅
**Acceptance criteria**
- [x] `<meta name="robots" content="index, follow">` and `<link rel="canonical" href="https://heeltotoe.pl/">` are added, matching `og:url`.

---

### HTT-23 – Reduce layout shift while fonts load
**Feedback:** Layout shifts are small but "could be slightly improved".

**Likely cause:** The Google Fonts (Fredoka, Nunito) arrive after the page is drawn, so text changes size once.

**Fix ideas:** Download the two fonts and host them in the project with `<link rel="preload">`, or use `display=optional` in the Google Fonts link.

**Acceptance criteria**
- [ ] Lighthouse (Chrome DevTools → Lighthouse) reports a Cumulative Layout Shift below 0.1 on mobile.

---

### HTT-24 – Contact section: text left, logo right ✅
**Why:** We tried a test version and liked it better than the centred layout. It reads more easily and the logo gets more space.

**Acceptance criteria**
- [x] On desktop the heading, text, button and address are left-aligned, with a large logo (up to 240 px) on the right.
- [x] On phones a smaller logo (96 px) sits top-right with the heading wrapping around it, and nothing scrolls sideways.
- [x] Works in light and dark mode.

---

### HTT-25 – Old stylesheet loaded on tablet ✅
**Problem:** On a tablet the new page showed both logos, a visible "Skip to content" link, an unstyled Menu button and a centred contact section. The new `index.html` was loading the old `style.css`, either because the file wasn't replaced or because the browser used an old saved copy.

**Fix:** `index.html` now loads `style.css?v=4` and `script.js?v=4`. When the CSS or JS changes, raise the number (v=5, v=6…) so every browser fetches the new file.

**Acceptance criteria**
- [x] After replacing the whole project folder, the tablet shows one logo, the tagline under the name, no Menu button and the side-by-side contact section.

