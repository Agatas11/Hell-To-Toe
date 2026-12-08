# Heel To Toe – Landing Page

*Shoe repair & care in Szczecin*
# Agata Świrska, Jane Munywoki


## Info

Business name: Heel To Toe (heeltotoe.pl)
Service: Shoe repair and care
Target Audience: All people that don’t want to buy new shoes and take care of the ones they
        have
Services: Heel and sole repair, cleaning and polishing, stretching, custom insoles
Aspects: people don’t have to buy new shoes for the whole price, but repair the current ones
        for a much lower price, clear prices before the repair or cleaning starts, booking a
        repair option (customer can send a photo of a damaged shoe and book a repair/cleaning
        visit ahead of time without physically coming to the store.


## User story

“As a person who does not want to buy new shoes, I want to see which shoe services are offered (repair, cleaning, insoles), so that I can decide where to take my damaged or worn shoes.”
- The services section lists each service with a short description.
- Each service shows a minimum price or price range (depending on the level of damage).
- The section is easy to find on the main navigation heading.


## Colour palette

- Primary: #190F0A (dark brown) – text and contact section
- Secondary: #5E4C40 (warm taupe) – prices, step numbers, tagline (darker than before for better contrast)
- Background: #F5EDE3 (cream) – background
- Accent: #472C1C (leather brown) – buttons and links

## Hero illustration

The hero image is an inline SVG (boot, new heel and cobbler's hammer) drawn with the palette's CSS variables, so it changes colour in dark mode automatically.

## Features

- Services with a price list per service (HTT-01, HTT-10)
- How it works, Why us, customer reviews (sample content) and FAQ sections (HTT-11, HTT-12)
- Booking form with photo upload, drop-off date and error messages (HTT-08)
  - This is a demo: there is no server, so the form shows a thank-you message instead of really sending.
- Dark mode that remembers your choice and doesn't flash on load (HTT-02, HTT-05)
- Hamburger menu on phones (HTT-09)
- Keyboard and screen-reader friendly: skip link, visible focus rings, reduced-motion support (HTT-04, HTT-06)
- Descriptive line under the brand name, key facts box and About us section, added after the first review round (HTT-16 to HTT-22)
- Directions link and social sharing preview (HTT-13, HTT-15)
  - The `og:image` link points to https://heeltotoe.pl/Images/og-image.png, so the preview only works once the site is online at that address.

## Files

- `index.html` – page content
- `style.css` – all styles (HTT-07)
- `script.js` – theme toggle, mobile menu, booking form
- `Images/` – logos (light and dark) and `og-image.png` for link previews
- `TICKETS.md` – our task list
