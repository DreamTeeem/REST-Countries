# DreamTeem Global

**Explore the World, One Stamp at a Time.**

DreamTeem Global is a travel-agency style country explorer built with semantic HTML5, CSS3 and vanilla JavaScript. It is my Per Scholas cumulative HTML, CSS and JavaScript assessment, based on the [Frontend Mentor](https://www.frontendmentor.io) "REST Countries API with color theme switcher" challenge.

- **Developer:** Fatima Edmonds
- **Repository:** https://github.com/DreamTeeem/REST-Countries
- **Live site:** https://dreamteeem.github.io/REST-Countries/

## Features

### Core country explorer

- Browse 250 destinations loaded live from the free [countries.dev](https://countries.dev) API, with the local `data.json` file as an automatic fallback (see [Country data and fallback](#country-data-and-fallback))
- A note under the search results says which source is in use: "Live data from countries.dev", or a highlighted message when saved data is shown
- Search destinations by name
- Filter by region (Africa, Americas, Asia, Europe, Oceania, Antarctic)
- Pagination (12 destinations per page)
- Destination detail page with native name, capital, population, region, subregion, languages, currencies and top-level domain
- Border country links to continue the journey to neighboring destinations
- Day and Night Mode, saved in `localStorage` so it stays the same on every page
- Responsive layouts for mobile, tablet and desktop

### Digital Passport

- Collect a virtual stamp from any destination page with **Collect Passport Stamp**
- Each stamp records the date it was collected
- Duplicate stamps are prevented. Once a stamp is collected, the button changes to **Passport Stamp Collected**
- Stamps are stored in `localStorage` (key: `dreamteem-passport`)
- The homepage shows the total number of destinations explored
- `passport.html` is styled like a luxury passport: an emerald and gold cover, a traveler record (destinations, regions, first and latest stamp), and ink-style stamps that link back to each destination
- A **Reset Passport** button (with a confirmation step) clears all stamps
- Supports Day and Night Mode

### Currency Comparison

- Shows each destination's currency name, code and symbol
- Converts any US dollar amount into the local currency. Destinations with more than one currency get a dropdown
- Uses live rates and shows the date they were last updated
- If rates cannot be loaded, or a currency is not supported, a clear message appears instead. **Rates are never estimated or made up.**

### Plan Your Stay

- Links to live hotel searches on Booking.com, Expedia, Hotels.com and Tripadvisor
- Choose to search the capital city or the whole country
- No hotel names, prices, rankings or availability are shown or invented. Each link opens that website's own search results in a new tab.

### Infinite Discovery (South Africa)

- Start from the **Infinite Discovery** card on the South Africa destination page, or open `discover.html`
- Eight connected photo scenes: Bo-Kaap (Cape Town), Table Mountain, the mountain plateau, the king protea, the Cape sugarbird, Boulders Beach penguins, Ndebele painted art and a Kruger National Park elephant
- Select hotspots on each photo to open a related scene or reveal a fact
- **Related Discoveries** gallery, a **Back** button, a breadcrumb trail and **Return to South Africa**
- Works with mouse, touch and keyboard. Every hotspot is also listed as a text button under **In This Photo**.
- Hotspots were placed by hand. **The app does not use automatic object recognition.**

### Easter egg: The Founder's Destination

- Search for **Philadelphia** with the homepage search bar (press Search or Enter). Capital letters and extra spaces are ignored.
- A surprise popup, "Secret Destination Unlocked", shows the founder's hometown, Philadelphia, Pennsylvania.
- It shows a daytime or nighttime photo of the Philadelphia skyline from the South Street Bridge, matching the current Day or Night Mode set by `theme.js`.
- Built with the HTML `<dialog>` element. It closes with the × button, **Continue Exploring**, the Escape key, or a click outside the popup. Keyboard focus stays inside the popup while it's open.
- Philadelphia is not added to `data.json`, and every other search works as before.

## Country data and fallback

The homepage and destination page both use one shared function, `getCountries()`, in `country-data.js`:

1. It requests `https://countries.dev/countries` with `fetch()` and `async`/`await`. The API is free, needs no key, and allows browser requests (CORS).
2. It checks that the response is a list of countries with names, codes and flags.
3. It **normalizes** each country, so the API data has the same field names and types as `data.json`. Missing values (for example, no capital or no land borders) get safe defaults.
4. If the API fails, returns an error, sends unexpected data, or takes more than 8 seconds, a `try...catch` loads `data.json` instead and normalizes it the same way.
5. The page shows which source was used. If both sources fail, the page asks the user to refresh.

`data.json` is kept exactly as supplied with the Frontend Mentor challenge.

If a flag image link is broken, the page swaps in a backup from flagcdn.com, the same source `data.json` uses for its flags.

## How to run it locally

The pages load data with `fetch()`, which browsers block when you open a file directly (`file://`). Use a small local web server:

1. Clone the repository:
   ```
   git clone https://github.com/DreamTeeem/REST-Countries.git
   cd REST-Countries
   ```
2. Start a local server, using either option:
   - **VS Code:** install the Live Server extension, right-click `index.html`, then choose **Open with Live Server**
   - **Python:** run `python -m http.server 5500`, then open http://localhost:5500
3. To deploy, push to GitHub and enable GitHub Pages for the branch. No build step is needed.

No API keys, packages or build tools are required.

## Project structure

| File | Purpose |
|---|---|
| `country-data.js` | Shared country loader: live API, data.json fallback, normalization, source note, flag backup |
| `index.html`, `script.js` | Homepage: hero, passport counter, search, region filter, pagination |
| `destination.html`, `destination.js` | Destination details, border countries, passport stamp button, Infinite Discovery card |
| `currency.js` | Currency list and USD converter |
| `accommodations.js` | Hotel search links |
| `passport.html`, `passport.js` | Digital Passport page |
| `passport-storage.js` | Shared `localStorage` helpers for passport stamps |
| `discover.html`, `discover.js` | Infinite Discovery scenes, hotspots and navigation |
| `founders.js` | The Founder's Destination Easter egg popup |
| `theme.js` | Day and Night Mode toggle |
| `style.css` | All styles (emerald, gold and ivory palette; Cinzel and Poppins fonts) |
| `assets/` | Hero images, Infinite Discovery photos and Founder's Destination photos |

## Data sources and credits

- **Country data (live):** [countries.dev](https://countries.dev), endpoint `https://countries.dev/countries`. Free, no API key.
- **Country data (fallback):** the `data.json` file supplied with the Frontend Mentor challenge (originally from the REST Countries API).
- **Flags:** image links from the country data, mostly served by [flagcdn.com](https://flagcdn.com), which is also the backup source.
- **Exchange rates:** [Rates By Exchange Rate API](https://www.exchangerate-api.com), using the free open endpoint `https://open.er-api.com/v6/latest/USD`. It needs no API key. Its [terms](https://www.exchangerate-api.com/terms) require attribution, which appears on every destination page.
- **Hotel searches:** links to [Booking.com](https://www.booking.com), [Expedia](https://www.expedia.com), [Hotels.com](https://www.hotels.com) and [Tripadvisor](https://www.tripadvisor.com). DreamTeem Global is not affiliated with these sites.
- **Infinite Discovery photos:** Wikimedia Commons, resized to 1280px wide for the web. Credits and licenses are also listed on `discover.html`.

| Scene | Author | License |
|---|---|---|
| [Bo-Kaap, Cape Town](https://commons.wikimedia.org/wiki/File:Bo-Kaap,_Cape_Town_-_BoKaap3893.jpg) | lumoplank | CC0 1.0 |
| [Table Mountain](https://commons.wikimedia.org/wiki/File:Cape_Town_(ZA),_Table_Mountain_--_2024_--_3437.jpg) | Dietmar Rabich | CC BY-SA 4.0 |
| [On Top of Table Mountain](https://commons.wikimedia.org/wiki/File:Cape_Town_(ZA),_Table_Mountain_--_2024_--_2825.jpg) | Dietmar Rabich | CC BY-SA 4.0 |
| [King Protea](https://commons.wikimedia.org/wiki/File:Protea_cynaroides_-_King_Protea_-_SA_national_flower_(36204827370).jpg) | Derek Keats | CC BY 2.0 |
| [Cape Sugarbird](https://commons.wikimedia.org/wiki/File:Cape_Sugarbird,_Promerops_cafer_at_Kirstenbosch_National_Botanical_Garden,_Cape_Town,_South_Africa._(44738890164).jpg) | Derek Keats | CC BY 2.0 |
| [Boulders Beach Penguins](https://commons.wikimedia.org/wiki/File:Simon%E2%80%99s_Town_(ZA),_Boulders_Beach,_Penguin_Colony_--_2024_--_3415.jpg) | Dietmar Rabich | CC BY-SA 4.0 |
| [Ndebele Painted Art](https://commons.wikimedia.org/wiki/File:Ndebele_Architecture.jpg) | Angela Abel | CC BY 4.0 |
| [Kruger National Park](https://commons.wikimedia.org/wiki/File:Kruger_National_Park_(ZA),_Elefant_--_2024_--_0649.jpg) | Dietmar Rabich | CC BY-SA 4.0 |

- **Founder's Destination photos:** two photos taken on July 23, 2016 from the same spot on the South Street Bridge, overlooking the Schuylkill River. The skyline includes One Liberty Place, Two Liberty Place and the Comcast Center. They are resized to 1280px wide and stored in `assets/founders/`.

| Photo | Author | License |
|---|---|---|
| [Day: Philadelphia from South Street Bridge July 2016 panorama 1](https://commons.wikimedia.org/wiki/File:Philadelphia_from_South_Street_Bridge_July_2016_panorama_1.jpg) | King of Hearts (Wikimedia Commons) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Night: Philadelphia from South Street Bridge July 2016 panorama 3](https://commons.wikimedia.org/wiki/File:Philadelphia_from_South_Street_Bridge_July_2016_panorama_3.jpg) | King of Hearts (Wikimedia Commons) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

## Limitations

- **The REST Countries API version this project first used was deprecated.** The site now uses countries.dev instead. When tested in December 2026, its values (population, capitals, currencies, borders) matched `data.json`, so "live" means a working online source, not necessarily newer numbers.
- **When the API is unavailable**, the site shows `data.json`, which is a fixed snapshot and may be out of date.
- **Afghanistan's flag:** in December 2026 the API's flag link for Afghanistan was broken (HTTP 400), so the backup image from flagcdn.com is shown. That backup is the same flag that `data.json` uses.
- **The site downloads the full country list (about 330 KB) on each page load**, because the destination page needs every country to name its border countries.
- **Some currency codes in the country data are retired.** Examples: Belarus `BYR`, Mauritania `MRO`, São Tomé and Príncipe `STD`, Venezuela `VEF`. A few others have no exchange rates at all, such as `KPW`, `CKD` and `PND`. For these, the converter says a rate is not available instead of guessing. (Belarus also lists the current `BYN`, which works.)
- **Exchange rates update about once a day** and are for reference only, not for real transactions. To respect the free service, rates are cached in `localStorage` until the provider's next update.
- **The hotel links open third-party searches.** Results, prices and availability come from those websites and can change.
- **Infinite Discovery is curated by hand** and covers South Africa only. Hotspot positions and facts are written manually.
- **Passport stamps are saved in one browser only.** They don't sync between devices, and clearing site data removes them.

## Future improvements

- Add Infinite Discovery journeys for more destinations by adding entries to `discoveryPages` (in `destination.js`) and scenes in a similar data file
- Let travelers add notes or photos to their passport stamps
- Export or share the passport as an image
- Map retired currency codes to their replacements once the official conversion rules are confirmed
- Cache the live country list in `localStorage` for a few hours, so moving between pages is faster
- Use the API's single-country endpoint (`/countries/alpha/{code}`) on destination pages that don't need border names
- Add automated accessibility testing (for example, axe) to the workflow

## What I practiced

Semantic HTML, responsive CSS (Grid, Flexbox and media queries), DOM manipulation, event listeners, arrays and objects, `async`/`await` with `fetch()`, error handling with `try`/`catch`, `localStorage`, URL parameters, and accessibility (labels, `aria-live` status messages, keyboard focus and reduced motion).
