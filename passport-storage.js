// Digital Passport storage helpers
// Shared by index.html, destination.html and passport.html.
// Stamps are saved in localStorage as an array of objects.

const PASSPORT_KEY = 'dreamteem-passport';

function getPassportStamps() {

    const savedStamps = localStorage.getItem(PASSPORT_KEY);

    if (!savedStamps) {
        return [];
    }

    // If the saved text was damaged, start with an empty passport
    // instead of breaking the page.
    try {
        const stamps = JSON.parse(savedStamps);
        return Array.isArray(stamps) ? stamps : [];
    } catch (error) {
        console.error('Passport data could not be read', error);
        return [];
    }

}

function hasPassportStamp(countryCode) {

    return getPassportStamps().some(
        stamp => stamp.code === countryCode
    );

}

function collectPassportStamp(country) {

    // Prevent duplicate stamps
    if (hasPassportStamp(country.alpha3Code)) {
        return false;
    }

    const stamps = getPassportStamps();

    const newStamp = {
        code: country.alpha3Code,
        name: country.name,
        flag: country.flags.png,
        flagBackup: country.flags.backup || '',
        region: country.region,
        capital: country.capital || '',
        date: new Date().toISOString()
    };

    stamps.push(newStamp);

    localStorage.setItem(
        PASSPORT_KEY,
        JSON.stringify(stamps)
    );

    return true;

}

function clearPassportStamps() {

    localStorage.removeItem(PASSPORT_KEY);

}
