# DreamTeem Global

**Explore the World, One Stamp at a Time.**

DreamTeem Global is a travel-agency style country explorer built with semantic HTML5, CSS3 and vanilla JavaScript. It is my Per Scholas cumulative HTML, CSS and JavaScript assessment, based on the [Frontend Mentor](https://www.frontendmentor.io) "REST Countries API with color theme switcher" challenge.

- **Developer:** Fatima Edmonds
- **Repository:** https://github.com/DreamTeeem/REST-Countries
- **Live site:** https://dreamteeem.github.io/REST-Countries/

## Features

### Core country explorer

- Browse 250 destinations loaded from the local `data.json` dataset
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

## How to run it locally

The pages load `data.json` with `fetch()`, which browsers block when you open a file directly (`file://`). Use a small local web server:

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
| `index.html`, `script.js` | Homepage: hero, passport counter, search, region filter, pagination |
| `destination.html`, `destination.js` | Destination details, border countries, passport stamp button, Infinite Discovery card |
| `currency.js` | Currency list and USD converter |
| `accommodations.js` | Hotel search links |
| `passport.html`, `passport.js` | Digital Passport page |
| `passport-storage.js` | Shared `localStorage` helpers for passport stamps |
| `discover.html`, `discover.js` | Infinite Discovery scenes, hotspots and navigation |
| `theme.js` | Day and Night Mode toggle |
| `style.css` | All styles (emerald, gold and ivory palette; Cinzel and Poppins fonts) |
| `assets/` | Hero images and Infinite Discovery photos |

## Data sources and credits

- **Country data:** the `data.json` file supplied with the Frontend Mentor challenge (originally from the REST Countries API).
- **Flags:** image links in `data.json`, served by [flagcdn.com](https://flagcdn.com).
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

## Limitations

- **The REST Countries API version this project first used was deprecated**, so the site uses the static `data.json` file. That data is a snapshot and may be out of date (for example, population figures).
- **Some currency codes in `data.json` are retired.** Examples: Belarus `BYR`, Mauritania `MRO`, São Tomé and Príncipe `STD`, Venezuela `VEF`. A few others have no exchange rates at all, such as `KPW`, `CKD` and `PND`. For these, the converter says a rate is not available instead of guessing. (Belarus also lists the current `BYN`, which works.)
- **Exchange rates update about once a day** and are for reference only, not for real transactions. To respect the free service, rates are cached in `localStorage` until the provider's next update.
- **The hotel links open third-party searches.** Results, prices and availability come from those websites and can change.
- **Infinite Discovery is curated by hand** and covers South Africa only. Hotspot positions and facts are written manually.
- **Passport stamps are saved in one browser only.** They don't sync between devices, and clearing site data removes them.

## Future improvements

- Add Infinite Discovery journeys for more destinations by adding entries to `discoveryPages` (in `destination.js`) and scenes in a similar data file
- Let travelers add notes or photos to their passport stamps
- Export or share the passport as an image
- Map retired currency codes to their replacements once the official conversion rules are confirmed
- Move country data to a maintained, key-free API if a suitable one becomes available
- Add automated accessibility testing (for example, axe) to the workflow

## What I practiced

Semantic HTML, responsive CSS (Grid, Flexbox and media queries), DOM manipulation, event listeners, arrays and objects, `async`/`await` with `fetch()`, error handling with `try`/`catch`, `localStorage`, URL parameters, and accessibility (labels, `aria-live` status messages, keyboard focus and reduced motion).
