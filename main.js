const rates = {
    USD: 1,
    EUR: 1.18,
    RUB: 0.013,
    RSD: 0.010,
};

document.addEventListener('DOMContentLoaded', function() {
    amountInput = document.getElementById('amount');
    fromSelect = document.getElementById('fromCurr');
    toSelect = document.getElementById('toCurr');
    convertBtn = document.getElementById('convertBtn');
    resultSpan = document.getElementById('resultValue');

    function convert() {
        let amount = parseFloat(amountInput.value);
        const fromCurr = fromSelect.value;
        const toCurr = toSelect.value;
        const rateFrom = rates[fromCurr];
        const rateTo = rates[toCurr];
        let result = (amount * rateFrom) / rateTo;
        result = result.toFixed(2);
        resultSpan.textContent = result;
    }

    convertBtn.addEventListener('click', convert)
    amountInput.addEventListener('input', convert)
    fromSelect.addEventListener('change', convert)
    toSelect.addEventListener('change', convert)

    convert();
})