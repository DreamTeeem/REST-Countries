const destinationDetails =
    document.getElementById('destination-details');

const destinationStatus =
    document.getElementById('destination-status');

const urlParams = new URLSearchParams(window.location.search);

const countryCode = urlParams.get('code');

console.log(countryCode);
async function loadDestination() {

    destinationStatus.textContent = 'Loading destination...';

    try {
        const response = await fetch('./data.json');

        if (!response.ok) {
            throw new Error('Unable to load destination data');
        }

        const countries = await response.json();

        const country = countries.find(
            item => item.alpha3Code === countryCode
        );

        if (!country) {
            throw new Error('Destination not found');
        }

        destinationStatus.textContent = '';

        displayDestination(country);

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

            </div>

        </div>
    `;
    const flag = document.querySelector('.destination-flag');

    flag.src = country.flags.png;
    flag.alt = `Flag of ${country.name}`;

    document.getElementById('destination-name').textContent = country.name;

    document.getElementById('native-name').textContent = country.nativeName || 'N/A';

    document.getElementById('capital').textContent = country.capital || 'N/A';

    document.getElementById('population').textContent = country.population.toLocaleString();

    document.getElementById('region').textContent = country.region;

    document.getElementById('subregion').textContent = country.subregion || 'N/A';

    document.getElementById('languages').textContent =
        country.languages?.map(language => language.name).join(', ') || 'N/A';

    document.getElementById('currencies').textContent =
        country.currencies?.map(currency => currency.name).join(', ') || 'N/A';

    document.getElementById('domain').textContent =
        country.topLevelDomain?.join(', ') || 'N/A';

}
loadDestination();