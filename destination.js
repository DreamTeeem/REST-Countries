const destinationDetails =
    document.getElementById('destination-details');

const destinationStatus =
    document.getElementById('destination-status');

const urlParams = new URLSearchParams(window.location.search);

const countryCode = urlParams.get('code');

async function loadDestination() {

    destinationStatus.textContent = 'Loading destination...';

    try {
        // getCountries() is in country-data.js (live API with data.json fallback).
        // We load every country so border country names can be shown.
        const result = await getCountries();

        const countries = result.countries;

        displayDataSource('data-source', result.source);

        const country = countries.find(
            item => item.alpha3Code === countryCode
        );

        if (!country) {
            throw new Error('Destination not found');
        }

        destinationStatus.textContent = '';

        displayDestination(country);
        displayBorderCountries(country, countries);
        setupPassportButton(country);
        setupCurrencySection(country);
        setupAccommodations(country);
        displayDiscoveryLink(country);
        document.title = `DreamTeem Global | ${country.name}`;

    } catch (error) {
        destinationStatus.textContent = error.message;
        console.error(error);
    }
}
function displayDestination(country) {

    destinationDetails.innerHTML = `
        <div class="destination-overview">

            <img class="destination-flag">

            <div class="destination-information">

                <h1 id="destination-name"></h1>

                <p><strong>Native Name:</strong> <span id="native-name"></span></p>
                <p><strong>Capital:</strong> <span id="capital"></span></p>
                <p><strong>Population:</strong> <span id="population"></span></p>
                <p><strong>Region:</strong> <span id="region"></span></p>
                <p><strong>Subregion:</strong> <span id="subregion"></span></p>
                <p><strong>Languages:</strong> <span id="languages"></span></p>
                <p><strong>Currencies:</strong> <span id="currencies"></span></p>
                <p><strong>Top Level Domain:</strong> <span id="domain"></span></p>

                <div class="passport-action">

                    <button type="button" id="collect-stamp" class="btn-primary">
                        Collect Passport Stamp
                    </button>

                    <p id="stamp-status" role="status"></p>

                </div>

            </div>

        </div>

        <section class="travel-section" aria-labelledby="currency-title">

            <h2 id="currency-title">Currency Comparison</h2>

            <ul id="currency-list" class="currency-list"></ul>

            <form id="currency-converter" class="currency-converter">

                <div class="converter-field">
                    <label for="usd-amount">Amount in US Dollars (USD)</label>
                    <input type="number" id="usd-amount" min="0" step="any" value="100" inputmode="decimal">
                </div>

                <div class="converter-field" id="currency-select-group">
                    <label for="currency-select">Compare with</label>
                    <select id="currency-select"></select>
                </div>

            </form>

            <p id="currency-result" class="currency-result" role="status"></p>

            <p class="source-note" id="currency-source">
                <span id="rate-date"></span>
                <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a>
            </p>

        </section>

        <section class="travel-section" aria-labelledby="stay-title">

            <h2 id="stay-title">Plan Your Stay</h2>

            <p>Compare accommodations on trusted travel websites.</p>

            <div class="converter-field stay-field">
                <label for="stay-place">Where would you like to stay?</label>
                <select id="stay-place"></select>
            </div>

            <ul id="hotel-links" class="hotel-links"></ul>

            <p class="source-note">
                Links open each website's own live search. DreamTeem Global does not
                set prices or check availability, and is not affiliated with these websites.
            </p>

        </section>

        <section class="border-section" aria-labelledby="border-title">

    <h2 id="border-title">Continue Your Journey</h2>

    <p>Explore neighboring destinations.</p>

    <div id="border-countries" class="border-countries">
        <!-- Border country links will be generated here -->
    </div>

</section>
    `;
    const flag = document.querySelector('.destination-flag');

    setFlagImage(flag, country);

    document.getElementById('destination-name').textContent = country.name;

    document.getElementById('native-name').textContent = country.nativeName || 'N/A';

    document.getElementById('capital').textContent = country.capital || 'N/A';

    document.getElementById('population').textContent = country.population.toLocaleString();

    document.getElementById('region').textContent = country.region;

    document.getElementById('subregion').textContent = country.subregion || 'N/A';

    document.getElementById('languages').textContent =
        country.languages?.map(language => language.name).join(', ') || 'N/A';

    document.getElementById('currencies').textContent =
        country.currencies
            ?.map(currency => currency.code ? `${currency.name} (${currency.code})` : currency.name)
            .join(', ') || 'N/A';

    document.getElementById('domain').textContent =
        country.topLevelDomain?.join(', ') || 'N/A';

}
function displayBorderCountries(country, countries) {

    const borderContainer = document.getElementById('border-countries');

    if (!country.borders || country.borders.length === 0) {

        borderContainer.textContent =
            'This destination has no land borders.';

        return;
    }

    country.borders.forEach(borderCode => {

        const borderCountry = countries.find(
            item => item.alpha3Code === borderCode
        );

        if (borderCountry) {

            const link = document.createElement('a');

            link.classList.add('border-link');

            link.textContent = borderCountry.name;

            link.href =
                `destination.html?code=${encodeURIComponent(borderCountry.alpha3Code)}`;

            borderContainer.appendChild(link);

        }

    });

}
// Infinite Discovery: destinations that have a visual exploration.
// South Africa is the first one; more can be added to this object.
const discoveryPages = {
    ZAF: {
        page: 'discover.html',
        image: 'assets/discovery/cape-town-bo-kaap.jpg'
    }
};

function displayDiscoveryLink(country) {

    const discovery = discoveryPages[country.alpha3Code];

    if (!discovery) {
        return;
    }

    const section = document.createElement('section');

    section.className = 'travel-section discover-card';
    section.setAttribute('aria-labelledby', 'discover-title');

    section.innerHTML = `
        <img alt="">
        <div>
            <h2 id="discover-title">Infinite Discovery</h2>
            <p></p>
            <a class="btn-primary">Start Exploring</a>
        </div>
    `;

    section.querySelector('img').src = discovery.image;
    section.querySelector('p').textContent =
        `Step inside ${country.name} through photographs. Select mountains, plants, wildlife and art to uncover related places and stories.`;
    section.querySelector('a').href = discovery.page;

    // Place it just before "Continue Your Journey"
    const borderSection = document.querySelector('.border-section');
    borderSection.before(section);

}

// Digital Passport: collect a stamp for this destination
function setupPassportButton(country) {

    const stampButton = document.getElementById('collect-stamp');
    const stampStatus = document.getElementById('stamp-status');

    function updateStampButton() {

        if (hasPassportStamp(country.alpha3Code)) {
            stampButton.textContent = 'Passport Stamp Collected';
            stampButton.disabled = true;
        }

    }

    stampButton.addEventListener('click', () => {

        const collected = collectPassportStamp(country);

        if (collected) {
            stampStatus.innerHTML = '';
            stampStatus.append(
                `${country.name} stamp added to your passport! `
            );

            const passportLink = document.createElement('a');
            passportLink.href = 'passport.html';
            passportLink.textContent = 'View passport';
            stampStatus.appendChild(passportLink);
        } else {
            stampStatus.textContent =
                'This stamp is already in your passport.';
        }

        updateStampButton();

    });

    updateStampButton();

}
loadDestination();