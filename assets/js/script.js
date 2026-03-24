const amount = document.querySelector('#amount');
const fromCurrency = document.querySelector('#fromCurrency');
const toCurrency = document.querySelector('#toCurrency');
const convertBtn = document.querySelector('#convertBtn');
const swapBtn = document.querySelector('#swapBtn');
const result = document.querySelector('#result');

const api_key = "edeb867c1781fcb7b209f24a";
const api_url = "https://v6.exchangerate-api.com/v6/";

async function convertCurrency() {

    let amt = amount.value;
    let from = fromCurrency.value;
    let to = toCurrency.value;

    if (amt === "" || amt <= 0) {
        result.innerText = "Enter valid amount ❗";
        return;
    }

    result.innerText = "Converting... ⏳";

    try {
        let response = await fetch(`${api_url}${api_key}/latest/${from}`);
        let data = await response.json();

        let rate = data.conversion_rates[to];
        let convertedAmount = (amt * rate).toFixed(2);

        result.innerText = `${amt} ${from} = ${convertedAmount} ${to}`;
    } catch (error) {
        result.innerText = "Something went wrong ❌";
        console.error(error);
    }
}

convertCurrency();
convertBtn.addEventListener('click', convertCurrency);

swapBtn.addEventListener('click', () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});
