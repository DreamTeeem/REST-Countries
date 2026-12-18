let allCountries = [];

const countriesGrid = document.getElementById('countries-grid');
let currentPage = 1;
const countriesPerPage = 12;

const prevPage = document.getElementById('prev-page');
const nextPage = document.getElementById('next-page');
const pageInfo = document.getElementById('page-info');
const searchForm = document.getElementById('search-form');
const countrySearch = document.getElementById('country-search');
const regionButtons = document.querySelectorAll('.region-btn');
const countryStatus = document.getElementById('country-status');

let searchTerm = '';
let selectedRegion = '';

function getFilteredCountries() {
    return allCountries.filter(country => {

        const matchesSearch = country.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesRegion =
            selectedRegion === '' ||
            country.region === selectedRegion ||
            (selectedRegion === 'Antarctic' &&
                ['Antarctic Ocean', 'Polar'].includes(country.region));

        return matchesSearch && matchesRegion;
    });
}
function displayPage() {
    const filteredCountries = getFilteredCountries();

    const startIndex = (currentPage - 1) * countriesPerPage;
    const endIndex = startIndex + countriesPerPage;

    const pageCountries = filteredCountries.slice(startIndex, endIndex);

    displayCountries(pageCountries);

    const totalPages = Math.ceil(
        filteredCountries.length / countriesPerPage
    );

    pageInfo.textContent = totalPages === 0
        ? 'No results'
        : `Page ${currentPage} of ${totalPages}`;

    prevPage.disabled = currentPage === 1;
    nextPage.disabled = currentPage >= totalPages;

    countryStatus.textContent = filteredCountries.length === 0
        ? 'No destinations found. Try another search.'
        : `${filteredCountries.length} destinations found`;
}
prevPage.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayPage();
    }
});

nextPage.addEventListener('click', () => {

    const totalPages = Math.ceil(
        getFilteredCountries().length / countriesPerPage
    );

    if (currentPage < totalPages) {
        currentPage++;
        displayPage();
    }

});
searchForm.addEventListener('submit', (event) => {

    event.preventDefault();

    // Easter egg (founders.js): show the surprise popup and keep the
    // current destination list as it is
    if (isFoundersSearch(countrySearch.value)) {
        openFoundersPopup();
        return;
    }

    searchTerm = countrySearch.value.trim();

    currentPage = 1;

    displayPage();

});
regionButtons.forEach(button => {

    button.addEventListener('click', () => {

        selectedRegion = button.dataset.region;

        currentPage = 1;

        regionButtons.forEach(regionButton => {
            regionButton.classList.remove('active');
            regionButton.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        displayPage();

    });

});

// Digital passport counter (uses getPassportStamps from passport-storage.js)
function updatePassportCount() {

    const passportCount = document.getElementById('passport-count');
    const passportLabel = document.getElementById('passport-count-label');

    const totalStamps = getPassportStamps().length;

    passportCount.textContent = totalStamps;

    passportLabel.textContent = totalStamps === 1
        ? 'Destination Explored'
        : 'Destinations Explored';

}

updatePassportCount();

// 'pageshow' also runs when the user returns with the Back button,
// so the count stays up to date after collecting a new stamp.
window.addEventListener('pageshow', updatePassportCount);

async function fetchCountries() {

    countryStatus.textContent = 'Loading destinations...';

    try {
        // getCountries() is in country-data.js (live API with data.json fallback)
        const result = await getCountries();

        allCountries = result.countries;

        displayDataSource('data-source', result.source);

        displayPage();

    } catch (error) {
        countryStatus.textContent =
            'Destinations could not be loaded. Please refresh the page to try again.';
        console.error(error);
    }
}

function displayCountries(countries) {
    countriesGrid.innerHTML = '';

    countries.forEach(country => {
        const card = document.createElement('article');

        card.classList.add('country-card');

        card.innerHTML = `
            <img class="country-flag" loading="lazy">

            <div class="country-info">
                <h3></h3>
                <p><strong>Population:</strong> <span></span></p>
                <p><strong>Region:</strong> <span></span></p>
                <p><strong>Capital:</strong> <span></span></p>

                <a class="destination-link">Explore Destination</a>
            </div>
        `;

        const flag = card.querySelector('.country-flag');

        setFlagImage(flag, country);

        card.querySelector('h3').textContent = country.name;

        const details = card.querySelectorAll('.country-info span');

        details[0].textContent = country.population.toLocaleString();
        details[1].textContent = country.region;
        details[2].textContent = country.capital || 'N/A';

        card.querySelector('.destination-link').href =
            `destination.html?code=${encodeURIComponent(country.alpha3Code)}`;

        countriesGrid.appendChild(card);
    });
}

fetchCountries();