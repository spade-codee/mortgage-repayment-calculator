const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateMortgage, validate } = require('../mortgage.js');

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.01, `${actual} != ${expected}`);

test('repayment matches the reference figures shown in the design', () => {
    const { monthly, total } = calculateMortgage(300000, 25, 5.25);
    near(monthly, 1797.74);
    near(total, 539322.94);
});

test('interest-only total includes the capital still owed', () => {
    const { monthly, total } = calculateMortgage(300000, 25, 5.25, 'interest-only');
    near(monthly, 1312.5);
    near(total, 693750);
});

test('a 0% rate spreads the capital evenly', () => {
    near(calculateMortgage(120000, 10, 0).monthly, 1000);
});

test('validate reports each bad field and accepts 0%', () => {
    assert.deepEqual(Object.keys(validate({ amount: NaN, years: 0, rate: -1 })), ['amount', 'years', 'rate']);
    assert.deepEqual(validate({ amount: 1, years: 1, rate: 0 }), {});
});
