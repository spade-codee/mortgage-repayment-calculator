const form = document.querySelector('.calculator-form');
const clearAllButton = document.querySelector('.clear-all');
const resultsSection = document.querySelector('.results-section');
const resultsContent = document.querySelector('.results-content');
const monthlyPaymentElement = document.querySelector('.monthly-payment .amount');
const totalPaymentElement = document.querySelector('.total-payment .amount');

const inputs = {
    amount: document.getElementById('mortgage-amount'),
    years: document.getElementById('mortgage-term'),
    rate: document.getElementById('interest-rate'),
};

const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

function clearError(input) {
    const group = input.closest('.form-group');
    group.classList.remove('error');
    group.querySelector('.error-message')?.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
}

function showError(input, message) {
    const error = document.createElement('p');
    error.className = 'error-message';
    error.id = `${input.id}-error`;
    error.textContent = message;
    const group = input.closest('.form-group');
    group.classList.add('error');
    group.appendChild(error);
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', error.id);
}

function update() {
    Object.values(inputs).forEach(clearError);
    const values = {
        amount: inputs.amount.valueAsNumber,
        years: inputs.years.valueAsNumber,
        rate: inputs.rate.valueAsNumber,
    };
    const errors = Mortgage.validate(values);
    const invalid = Object.keys(errors);
    invalid.forEach((key) => showError(inputs[key], errors[key]));

    resultsContent.classList.toggle('hidden', invalid.length > 0);
    if (invalid.length > 0) {
        inputs[invalid[0]].focus();
        return;
    }

    const type = form.querySelector('input[name="mortgage-type"]:checked').value;
    const { monthly, total } = Mortgage.calculateMortgage(values.amount, values.years, values.rate, type);
    monthlyPaymentElement.textContent = currency.format(monthly);
    totalPaymentElement.textContent = currency.format(total);
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
});

Object.values(inputs).forEach((input) => input.addEventListener('input', () => clearError(input)));

clearAllButton.addEventListener('click', () => {
    Object.values(inputs).forEach((input) => {
        input.value = '';
        clearError(input);
    });
    document.getElementById('repayment').checked = true;
    resultsContent.classList.add('hidden');
    inputs.amount.focus();
});

update();
