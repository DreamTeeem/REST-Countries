// Easter egg: The Founder's Destination
// Searching "Philadelphia" opens a surprise popup.
// Uses the built-in <dialog> element, which already supports
// closing with the Escape key and keeps keyboard focus inside it.

const foundersDialog = document.getElementById('founders-dialog');

// True when the search text is "philadelphia", ignoring
// capital letters and extra spaces (e.g. "  PhilaDelphia ")
function isFoundersSearch(searchText) {

    const cleaned = searchText.trim().replace(/\s+/g, ' ').toLowerCase();

    return cleaned === 'philadelphia';

}

function openFoundersPopup() {

    foundersDialog.showModal();

}

// The × button and "Continue Exploring" both close the popup
document.querySelectorAll('[data-close-founders]').forEach(button => {

    button.addEventListener('click', () => foundersDialog.close());

});

// Clicking the dark area outside the popup also closes it
foundersDialog.addEventListener('click', event => {

    if (event.target === foundersDialog) {
        foundersDialog.close();
    }

});
