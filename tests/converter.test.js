// 1. Import Node.js testing modules

const test = require('node:test');
const assert = require('node:assert/strict');

const m = require('../js/converter');


// 2. Expected conversion results

const expected = [
    3.048,
    304.8,
    120,
    11.0231,
    5000,
    20 / 3.78541,
    20000
];

const formatted = [
    '3.048',
    '304.800',
    '120.000',
    '11.023',
    '5000.000',
    '5.283',
    '20000.000'
];


// 3. Test all seven conversion formulas

expected.forEach((n, i) => {

    test(m.labels[i], () => {

        const actual = m.convert(10, 5, 20).values[i];

        assert.ok(Math.abs(actual - n) < 1e-9);

        assert.equal(m.format(actual), formatted[i]);

    });
});


// 4. Test zero input

test('zero', () => {

    assert.deepEqual(
        m.convert(0, 0, 0).values,
        Array(7).fill(0)
    );

});


// 5. Test decimal input

test('decimal', () => {

    assert.equal(
        m.format(m.convert('0.5', '1.25', '0.1').values[0]),
        '0.152'
    );

});


// 6. Test invalid inputs

for (const v of [
    '',
    ' ',
    'abc',
    '12abc',
    -1,
    null,
    NaN,
    Infinity,
    undefined
]) {

    test(`reject ${String(v)}`, () => {

        for (let i = 0; i < 3; i++) {

            const a = [1, 1, 1];

            a[i] = v;

            assert.throws(() => m.convert(...a));

        }
    });
}


// 7. Test numerical overflow

test('overflow', () => {

    assert.throws(
        () => m.convert(1, Number.MAX_VALUE, 1),
        /overflow/
    );

});


// 8. Test printable number range

test('printable range', () => {

    assert.throws(
        () => m.convert(1e21, 1, 1),
        /range/
    );

});


// 9. Test measurement units and slip alignment

test('units and alignment', () => {

    const s = m.slip(m.convert(10, 5, 20));

    m.labels.forEach((l, i) => {

        assert.ok(
            s.includes(
                l.padEnd(22) + formatted[i] + ' ' + m.units[i]
            )
        );

    });
});


// 10. Test floating-point precision

test('precision', () => {

    assert.equal(
        0.1 + 0.2,
        0.30000000000000004
    );

    assert.notEqual(0.1 + 0.2, 0.3);

    assert.ok(
        Math.abs(0.1 + 0.2 - 0.3) < 1e-12
    );

    assert.equal(m.format(0.1 + 0.2), '0.300');

    assert.equal(typeof m.format(1), 'string');

});