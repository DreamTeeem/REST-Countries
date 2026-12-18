// Vacation Accommodations
// Builds search links to well-known hotel and travel websites.
// We do NOT show hotel names, prices, ratings or availability:
// each link simply opens that website's own live search results.

const hotelSites = [
    {
        name: 'Booking.com',
        description: 'Hotels, apartments and guesthouses',
        buildUrl: place => `https://www.booking.com/searchresults.html?ss=${place}`
    },
    {
        name: 'Expedia',
        description: 'Hotels and vacation packages',
        buildUrl: place => `https://www.expedia.com/Hotel-Search?destination=${place}`
    },
    {
        name: 'Hotels.com',
        description: 'Hotel deals and reward nights',
        buildUrl: place => `https://www.hotels.com/Hotel-Search?destination=${place}`
    },
    {
        name: 'Tripadvisor',
        description: 'Traveler reviews and hotel comparisons',
        buildUrl: place => `https://www.tripadvisor.com/Search?q=${place}%20hotels`
    }
];

function setupAccommodations(country) {

    const placeSelect = document.getElementById('stay-place');
    const hotelLinks = document.getElementById('hotel-links');

    // Offer the capital city (if there is one) and the whole country
    const places = [];

    if (country.capital) {
        places.push(`${country.capital}, ${country.name}`);
    }

    places.push(country.name);

    places.forEach(place => {
        const option = document.createElement('option');
        option.value = place;
        option.textContent = place;
        placeSelect.appendChild(option);
    });

    function displayHotelLinks() {

        // encodeURIComponent makes names with spaces or accents safe in a URL
        const place = encodeURIComponent(placeSelect.value);

        hotelLinks.innerHTML = '';

        hotelSites.forEach(site => {

            const item = document.createElement('li');

            item.innerHTML = `
                <a class="hotel-link" target="_blank" rel="noopener noreferrer">
                    <span class="hotel-site"></span>
                    <span class="hotel-description"></span>
                    <span class="hotel-cta">Search stays &rarr;</span>
                </a>
            `;

            const link = item.querySelector('a');
            link.href = site.buildUrl(place);
            link.setAttribute(
                'aria-label',
                `Search stays in ${placeSelect.value} on ${site.name} (opens in a new tab)`
            );

            item.querySelector('.hotel-site').textContent = site.name;
            item.querySelector('.hotel-description').textContent = site.description;

            hotelLinks.appendChild(item);

        });

    }

    placeSelect.addEventListener('change', displayHotelLinks);

    displayHotelLinks();

}
