// Digital Passport page
// Reads stamps saved by passport-storage.js and displays them.

const stampList = document.getElementById('stamp-list');
const passportStatus = document.getElementById('passport-status');
const resetButton = document.getElementById('reset-passport');

// Turn a saved ISO date into a friendly date, e.g. "Dec 17, 2026"
function formatStampDate(isoDate) {

    return new Date(isoDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

}

function displayStats(stamps) {

    // A Set keeps only unique values, so each region is counted once
    const regions = new Set(stamps.map(stamp => stamp.region));

    document.getElementById('stat-total').textContent = stamps.length;
    document.getElementById('stat-regions').textContent = regions.size;

    if (stamps.length === 0) {
        document.getElementById('stat-first').textContent = '—';
        document.getElementById('stat-latest').textContent = '—';
        return;
    }

    // Stamps are saved in the order they were collected
    document.getElementById('stat-first').textContent =
        formatStampDate(stamps[0].date);

    document.getElementById('stat-latest').textContent =
        formatStampDate(stamps[stamps.length - 1].date);

}

function createStamp(stamp) {

    const item = document.createElement('li');
    item.classList.add('passport-stamp');

    item.innerHTML = `
        <img class="stamp-flag" alt="">
        <p class="stamp-name"></p>
        <p class="stamp-region"></p>
        <p class="stamp-date">
            <time></time>
        </p>
        <a class="stamp-link">Revisit</a>
    `;

    const flag = item.querySelector('.stamp-flag');
    flag.alt = `Flag of ${stamp.name}`;

    // If the saved flag link is broken, try the backup image once
    flag.addEventListener('error', () => {
        if (stamp.flagBackup && flag.src !== stamp.flagBackup) {
            flag.src = stamp.flagBackup;
        }
    }, { once: true });

    flag.src = stamp.flag;

    item.querySelector('.stamp-name').textContent = stamp.name;
    item.querySelector('.stamp-region').textContent = stamp.region;

    const time = item.querySelector('time');
    time.dateTime = stamp.date;
    time.textContent = `Entered ${formatStampDate(stamp.date)}`;

    const link = item.querySelector('.stamp-link');
    link.href = `destination.html?code=${encodeURIComponent(stamp.code)}`;
    link.setAttribute('aria-label', `Revisit ${stamp.name}`);

    return item;

}

function displayPassport() {

    const stamps = getPassportStamps();

    stampList.innerHTML = '';

    displayStats(stamps);

    if (stamps.length === 0) {
        passportStatus.textContent =
            'Your passport is empty. Open any destination and select "Collect Passport Stamp" to add your first stamp.';
        resetButton.hidden = true;
        return;
    }

    passportStatus.textContent = stamps.length === 1
        ? '1 stamp collected.'
        : `${stamps.length} stamps collected.`;

    resetButton.hidden = false;

    // Show the newest stamp first
    const newestFirst = [...stamps].reverse();

    newestFirst.forEach(stamp => {
        stampList.appendChild(createStamp(stamp));
    });

}

resetButton.addEventListener('click', () => {

    const confirmed = confirm(
        'Remove every stamp from your passport? This cannot be undone.'
    );

    if (confirmed) {
        clearPassportStamps();
        displayPassport();
    }

});

displayPassport();
