// Currency Comparison
// Compares US dollars (USD) with a destination's local currency.
//
// Exchange rates come from the free, no-key "Open Access" endpoint of
// ExchangeRate-API: https://www.exchangerate-api.com/docs/free
// Rates are updated about once a day. The provider asks free users to
// credit them and to avoid requesting more than once per update, so we
// save (cache) the response in localStorage until the next update time.

const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const RATES_CACHE_KEY = 'dreamteem-usd-rates';

// Get USD exchange rates, from the cache if it is still fresh
async function getUsdRates() {

    const cachedText = localStorage.getItem(RATES_CACHE_KEY);

    if (cachedText) {
        try {
            const cached = JSON.parse(cachedText);
            const nowInSeconds = Date.now() / 1000;

            if (cached.time_next_update_unix > nowInSeconds) {
                return cached;
            }
        } catch (error) {
            localStorage.removeItem(RATES_CACHE_KEY);
        }
    }

    const response = await fetch(RATES_URL);

    if (!response.ok) {
        throw new Error('Exchange rate service is unavailable');
    }

    const data = await response.json();

    if (data.result !== 'success' || !data.rates) {
        throw new Error('Exchange rate service returned no rates');
    }

    localStorage.setItem(RATES_CACHE_KEY, JSON.stringify(data));

    return data;

}

// Format a number as money, e.g. 1234.5 -> "1,234.50"
function formatMoney(amount) {

    return amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: amount < 1 ? 4 : 2
    });

}

// Only keep currencies with a real three-letter code
function getValidCurrencies(country) {

    return (country.currencies || []).filter(
        currency => /^[A-Z]{3}$/.test(currency.code || '')
    );

}

function setupCurrencySection(country) {

    const currencyList = document.getElementById('currency-list');
    const amountInput = document.getElementById('usd-amount');
    const currencySelect = document.getElementById('currency-select');
    const result = document.getElementById('currency-result');
    const rateDate = document.getElementById('rate-date');
    const converter = document.getElementById('currency-converter');

    const currencies = getValidCurrencies(country);

    // 1. List each currency with its code and symbol
    if (currencies.length === 0) {
        currencyList.innerHTML = '<li>No official currency is listed for this destination.</li>';
        converter.hidden = true;
        document.getElementById('currency-source').hidden = true;
        return;
    }

    currencies.forEach(currency => {

        const item = document.createElement('li');

        item.innerHTML = '<strong></strong> <span class="currency-code"></span>';
        item.querySelector('strong').textContent = currency.name;
        item.querySelector('.currency-code').textContent =
            currency.symbol
                ? `${currency.code} · ${currency.symbol}`
                : currency.code;

        currencyList.appendChild(item);

        const option = document.createElement('option');
        option.value = currency.code;
        option.textContent = `${currency.code} – ${currency.name}`;
        currencySelect.appendChild(option);

    });

    // Only show the dropdown when there is more than one currency
    document.getElementById('currency-select-group').hidden =
        currencies.length < 2;

    let rates = null;

    function showConversion() {

        if (!rates) {
            return;
        }

        const code = currencySelect.value;
        const rate = rates[code];
        const amount = Number(amountInput.value);

        // Never guess: if the service has no rate, say so
        if (!rate) {
            result.textContent =
                `A live USD to ${code} rate is not available from our exchange rate provider.`;
            return;
        }

        if (!amountInput.value || amount < 0 || Number.isNaN(amount)) {
            result.textContent = 'Enter a USD amount of 0 or more.';
            return;
        }

        result.innerHTML = `
            <span class="conversion-main"></span>
            <span class="conversion-rate"></span>
        `;

        result.querySelector('.conversion-main').textContent =
            `$${formatMoney(amount)} USD = ${formatMoney(amount * rate)} ${code}`;

        result.querySelector('.conversion-rate').textContent =
            `1 USD = ${formatMoney(rate)} ${code}  ·  1 ${code} = ${formatMoney(1 / rate)} USD`;

    }

    // Pressing Enter should not reload the page
    converter.addEventListener('submit', event => {
        event.preventDefault();
        showConversion();
    });

    amountInput.addEventListener('input', showConversion);
    currencySelect.addEventListener('change', showConversion);

    // 2. Load live rates
    async function loadRates() {

        result.textContent = 'Loading exchange rate...';

        try {
            const data = await getUsdRates();

            rates = data.rates;

            const updated = new Date(data.time_last_update_unix * 1000);

            rateDate.textContent = `Rate last updated ${updated.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })}. Rates are for reference only.`;

            showConversion();

        } catch (error) {

            console.error(error);

            result.textContent =
                'Exchange rates are unavailable right now. Please try again later.';

            rateDate.textContent = '';

        }

    }

    loadRates();

}
