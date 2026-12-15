# Voyager

Website mockup for Voyager, a luxury superyacht charter in the Pacific Northwest.

- `index.html`: the home page, with the reservation form (no build step; open it in a browser).
- `destinations.html`, `yacht.html`, `experiences.html`, `pricing.html`, `about.html`: the inside pages. Links such as `index.html?dest=alaska&occ=food#contact` fill in the reservation form.
- `portal.html`: a sample guest portal. It has no login and its data is made up; the lists are at the top of its script.
- `site.css`, `site.js`: styles, header and menu shared by every page. The header, menu and footer HTML is repeated in each file except the portal, so change it in all six.
- Destinations, decks and occasions are lists at the top of the script in `index.html`; edit them there.
- `assets/`: web-optimised photos and video from the live sites; `assets/sources.txt` lists where each came from.
