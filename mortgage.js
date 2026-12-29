// Pure mortgage maths, kept free of DOM code so it can be unit tested.
(function (root) {
    function calculateMortgage(amount, years, annualRate, type = 'repayment') {
        const monthlyRate = annualRate / 100 / 12;
        const payments = Math.round(years * 12);

        if (type === 'interest-only') {
            const monthly = amount * monthlyRate;
            // The capital is still owed at the end of an interest-only term.
            return { monthly, total: monthly * payments + amount };
        }

        // The annuity formula divides by zero at 0%, so handle it separately.
        const monthly = monthlyRate === 0
            ? amount / payments
            : (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -payments));
        return { monthly, total: monthly * payments };
    }

    function validate({ amount, years, rate }) {
        const errors = {};
        if (!Number.isFinite(amount) || amount <= 0) errors.amount = 'Enter a mortgage amount above 0';
        if (!Number.isFinite(years) || Math.round(years * 12) < 1) errors.years = 'Enter a term of at least one month';
        if (!Number.isFinite(rate) || rate < 0) errors.rate = 'Enter an interest rate of 0 or more';
        return errors;
    }

    const api = { calculateMortgage, validate };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.Mortgage = api;
})(typeof self !== 'undefined' ? self : this);
