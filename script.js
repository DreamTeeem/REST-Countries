let allCountries = [];
const countriesGrid = document.getElementById('countries-grid');

async function fetchCountries() {
    try {
        const response = await fetch('./data.json');

        if (!response.ok) {
            throw new Error('Unable to load country data');
        }

        allCountries = await response.json();

       displayCountries(allCountries);

    } catch (error) {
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

flag.src = country.flags.png;
flag.alt = `Flag of ${country.name}`;

card.querySelector('h3').textContent = country.name;

const details = card.querySelectorAll('.country-info span');

details[0].textContent = country.population.toLocaleString();
details[1].textContent = country.region;
details[2].textContent = country.capital || 'N/A';

card.querySelector('.destination-link').href =
    `destination.html?code=${encodeURIComponent(country.alpha3Code)}`;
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

        flag.src = country.flags.png;
        flag.alt = `Flag of ${country.name}`;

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