# Voyager

Website mockup for Voyager, a luxury superyacht charter in the Pacific Northwest.

- `index.html`: the home page, with the reservation form (no build step; open it in a browser).
- `destinations.html`, `yacht.html`, `experiences.html`, `pricing.html`, `about.html`: the inside pages. Links such as `index.html?dest=alaska&occ=food#contact` fill in the reservation form; `trip` starts the message, as the pricing page does.
- The single pages: five destinations (such as `san-juan-islands.html`), ten experiences (such as `sunset-cruise.html`) and `brokerage.html`. They share `page.css`. The destinations also share `route.css` and `route.js`, which light up the route chart as you scroll: a leg's `data-leg` and a stop's `id` match `data-on` in the chart.
- `sunset-cruise.html`: has its own styles and script. Every time on it comes from the date chosen on its year chart, worked out by `sunOn` at the top of `site.js`; `evening` in its script sets how long before and after sunset each part falls. Its button fills in the reservation form with the date, boarding time and extras.
- The mega menu: one list at the top of `site.js` fills the header panels and the phone menu. Add a new page there once.
- `portal.html`: a sample guest portal. It has no login and its data is made up; the lists are at the top of its script.
- `site.css`, `site.js`: styles, header and menu shared by every page. The header, menu and footer HTML is repeated in each file except the portal, so change it in every page.
- Destinations, decks and occasions are lists at the top of the script in `index.html`; edit them there.
- The footer: the sky over Lake Union is drawn by the end of `site.js` from Seattle's real time, sunrise and sunset. `plans` there lists which cruise it suggests at each hour.
- `assets/`: web-optimised photos and video from the live sites; `assets/sources.txt` lists where each came from.
