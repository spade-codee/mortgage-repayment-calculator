# Mortgage repayment calculator

Works out monthly and total costs for repayment and interest-only mortgages. Plain HTML, CSS and
JavaScript with no build step. Built from a [Frontend Mentor](https://www.frontendmentor.io) challenge.

## Run it

Open `repayment.html` in a browser.

## Test it

```sh
node --test tests/*.test.js
```

The maths lives in `mortgage.js`, separate from the page code in `repayment.js`.

For interest-only mortgages, the total includes the original loan, because it is still owed at the end of the term.
