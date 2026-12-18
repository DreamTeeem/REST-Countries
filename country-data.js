// Country data loader
// Shared by index.html and destination.html.
//
// 1. Try the live countries.dev API first (free, no API key).
// 2. If it fails, is too slow, or sends unexpected data,
//    fall back to the local data.json file.
// 3. Either way, return countries in the SAME shape, so the rest of
//    the app does not need to know where the data came from.

const COUNTRY_API_URL = 'https://countries.dev/countries';
const LOCAL_COUNTRY_URL = './data.json';

// Stop waiting for the live API after 8 seconds
const API_TIMEOUT_MS = 8000;

// Fetch a URL and return its JSON. Throws an error if anything goes wrong.
async function fetchJson(url, timeoutMs) {

    // AbortController lets us cancel a fetch that takes too long
    const controller = new AbortController();
    let timer;

    if (timeoutMs) {
        timer = setTimeout(() => controller.abort(), timeoutMs);
    }

    try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        return await response.json();

    } finally {
        clearTimeout(timer);
    }

}

// Check the data looks like a list of countries before we use it
function isValidCountryList(data) {

    return Array.isArray(data) &&
        data.length > 0 &&
        data.every(country =>
            country &&
            typeof country.name === 'string' &&
            typeof country.alpha3Code === 'string' &&
            country.flags &&
            typeof country.flags.png === 'string'
        );

}

// Backup flag image from flagcdn.com, the same source data.json uses.
// Used only if the main flag image fails to load.
function getBackupFlagUrl(alpha2Code) {

    return alpha2Code
        ? `https://flagcdn.com/w320/${alpha2Code.toLowerCase()}.png`
        : '';

}

// Show a country's flag in an <img>, switching to the backup image once
// if the main one is broken (for example, a dead link in the API data)
function setFlagImage(img, country) {

    img.alt = `Flag of ${country.name}`;

    img.addEventListener('error', () => {
        if (country.flags.backup && img.src !== country.flags.backup) {
            img.src = country.flags.backup;
        }
    }, { once: true });

    img.src = country.flags.png;

}

// Make one country match the structure the app expects
// (the same field names and types used in data.json).
// Missing values get safe defaults so the pages never break.
function normalizeCountry(country) {

    return {
        name: country.name,
        nativeName: country.nativeName || '',
        alpha2Code: country.alpha2Code || '',
        alpha3Code: country.alpha3Code,
        capital: country.capital || '',
        region: country.region || '',
        subregion: country.subregion || '',
        population: Number(country.population) || 0,
        languages: Array.isArray(country.languages) ? country.languages : [],
        currencies: Array.isArray(country.currencies) ? country.currencies : [],
        topLevelDomain: Array.isArray(country.topLevelDomain) ? country.topLevelDomain : [],
        borders: Array.isArray(country.borders) ? country.borders : [],
        flags: {
            png: country.flags.png,
            svg: country.flags.svg || country.flags.png,
            backup: getBackupFlagUrl(country.alpha2Code)
        },
        // In data.json "flag" is an image URL (the API sends an emoji)
        flag: country.flags.svg || country.flags.png
    };

}

// Load countries from the live API, or from data.json as a fallback.
// Returns an object: { countries: [...], source: 'api' or 'local' }
async function getCountries() {

    try {
        const apiData = await fetchJson(COUNTRY_API_URL, API_TIMEOUT_MS);

        if (!isValidCountryList(apiData)) {
            throw new Error('Live API returned data in an unexpected format');
        }

        return {
            countries: apiData.map(normalizeCountry),
            source: 'api'
        };

    } catch (apiError) {

        console.warn('Live country API unavailable, using data.json instead:', apiError.message);

        // If this also fails, the error goes to the page's own try...catch
        const localData = await fetchJson(LOCAL_COUNTRY_URL);

        if (!isValidCountryList(localData)) {
            throw new Error('Local country data is not valid');
        }

        return {
            countries: localData.map(normalizeCountry),
            source: 'local'
        };

    }

}

// Show which data source the page is using
function displayDataSource(elementId, source) {

    const sourceNote = document.getElementById(elementId);

    if (!sourceNote) {
        return;
    }

    sourceNote.classList.toggle('is-fallback', source === 'local');

    if (source === 'api') {
        sourceNote.innerHTML = 'Live data from <a href="https://countries.dev" target="_blank" rel="noopener">countries.dev</a>';
    } else {
        sourceNote.textContent =
            'The live country API is unavailable, so saved data (data.json) is shown. Some details may be out of date.';
    }

}
