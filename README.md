# Voyager

Website mockup for Voyager, a luxury superyacht charter in the Pacific Northwest.

- `index.html`: the home page, with the reservation form (no build step; open it in a browser).
- `destinations.html`, `yacht.html`, `experiences.html`, `pricing.html`, `about.html`: the inside pages. Links such as `index.html?dest=alaska&occ=food#contact` fill in the reservation form; `trip` starts the message, as the pricing page does.
- The single pages: five destinations (such as `san-juan-islands.html`), ten experiences (such as `sunset-cruise.html`) and `brokerage.html`. They share `page.css`. The destinations also share `route.css` and `route.js`, which light up the route chart as you scroll: a leg's `data-leg` and a stop's `id` match `data-on` in the chart.
- Six experiences (`sunset-cruise`, `champagne-brunch`, `dinner-extravaganza`, `spa-on-the-seas`, `party-at-the-dock` and `lake-washington-tour`) each have one interactive piece, with its styles and script in the page. They share `experience.css` and the opening in `route.css`. The coral summary near the end of each fills in the reservation form.
- `sunset-cruise.html`: every time comes from the date chosen on its year chart, worked out by `sunOn` at the top of `site.js`; `evening` in its script sets how long before and after sunset each part falls.
- `lake-washington-tour.html`: the route is timed from the distances on its map at 7 knots in the canal and 10 on the lake, plus the minutes at each stop in `pause`. Edit those to match how the captain runs it.
- `about.html`: turn the wind around Sucia Island and the yacht moves to a calm bay. The bays and their words are in `bays` at the top of its script; the shoreline itself decides which one is sheltered. It opens on the live wind at Friday Harbor from the National Weather Service (`api.weather.gov`, no key), or a southeast wind if that cannot be reached.
- The mega menu: one list at the top of `site.js` fills the header panels and the phone menu. Add a new page there once.
- `portal.html`: a sample guest portal. Its links are hidden for now by the last line of `site.css`; the page still opens at its address. It has no login and its data is made up; the lists are at the top of its script.
- `site.css`, `site.js`: styles, header and menu shared by every page. The header, menu and footer HTML is repeated in each file except the portal, so change it in every page.
- Destinations, decks and occasions are lists at the top of the script in `index.html`; edit them there.
- The footer: the sky over Lake Union is drawn by the end of `site.js` from Seattle's real time, sunrise and sunset. `plans` there lists which cruise it suggests at each hour.
- `assets/`: web-optimised photos and video from the live sites; `assets/sources.txt` lists where each came from.
