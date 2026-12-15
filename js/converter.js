// Shared conversion engine for browser and Node.js

const MeasureMate = (() => {

    // 1. Conversion constants

    const FEET_TO_METRES = 0.3048;
    const INCH_TO_CENTIMETRES = 2.54;
    const KG_TO_POUNDS = 2.20462;
    const US_GALLON_TO_LITRES = 3.78541;

    const METRES_TO_CENTIMETRES = 100;
    const KG_TO_GRAMS = 1000;
    const LITRES_TO_MILLILITRES = 1000;

    const DECIMAL_PLACES = 3;
    const LABEL_WIDTH = 22;


    // 2. Input validation

    function validate(value, label) {

        if (value === null) {
            throw Error(`${label}: cancelled.`);
        }

        if (typeof value !== 'number' && typeof value !== 'string') {
            throw Error(`${label}: enter a number.`);
        }

        if (typeof value === 'string' && !value.trim()) {
            throw Error(`${label}: input is required.`);
        }

        const n = Number(value);

        if (!Number.isFinite(n) || n < 0) {
            throw Error(`${label}: enter a finite non-negative number.`);
        }

        return n === 0 ? 0 : n;
    }


    // 3. Perform unit conversions

    function convert(feet, kg, litres) {

        feet = validate(feet, 'Length');
        kg = validate(kg, 'Mass');
        litres = validate(litres, 'Volume');


        // Length conversions

        const metres = feet * FEET_TO_METRES;
        const cm = metres * METRES_TO_CENTIMETRES;


        // Store all seven conversion results

        const values = [
            metres,
            cm,
            cm / INCH_TO_CENTIMETRES,
            kg * KG_TO_POUNDS,
            kg * KG_TO_GRAMS,
            litres / US_GALLON_TO_LITRES,
            litres * LITRES_TO_MILLILITRES
        ];


        // Check for numerical overflow

        if (!values.every(Number.isFinite)) {
            throw Error('Conversion overflow: use smaller quantities.');
        }


        // Check the printable number range

        if ([feet, kg, litres, ...values].some(n => n >= 1e21)) {
            throw Error('Quantity exceeds the printable range.');
        }

        return {
            inputs: [feet, kg, litres],
            values
        };
    }


    // 4. Conversion labels

    const labels = [
        'Metres',
        'Centimetres',
        'Inches',
        'Pounds',
        'Grams',
        'US gallons',
        'Millilitres'
    ];


    // 5. Measurement units

    const units = [
        'm',
        'cm',
        'in',
        'lb',
        'g',
        'US gal',
        'mL'
    ];


    // 6. Format numbers to three decimal places

    const format = n => n.toFixed(DECIMAL_PLACES);


    // 7. Generate the conversion slip

    function slip(result) {

        const [f, k, l] = result.inputs;

        const rows = [
            'MEASUREMATE',
            'Hardware-Shop Unit Conversion Slip',
            '----------------------------------------',
            `Inputs: ${format(f)} ft | ${format(k)} kg | ${format(l)} L`
        ];

        result.values.forEach((n, i) => {

            // Add category headings

            if (i === 0 || i === 3 || i === 5) {

                rows.push(
                    ['LENGTH', 'MASS', 'VOLUME'][
                        i === 0 ? 0 : i === 3 ? 1 : 2
                    ]
                );
            }


            // Align labels and display formatted results

            rows.push(
                `${labels[i].padEnd(LABEL_WIDTH)}${format(n)} ${units[i]}`
            );

        });

        return rows.join('\n');
    }


    // 8. Floating-point precision demonstration

    function precision() {

        const sum = 0.1 + 0.2;

        return `0.1 + 0.2 = ${sum}\ntoFixed(3) = ${format(sum)}\nStrict equality: ${sum === 0.3}\nWithin tolerance: ${Math.abs(sum - 0.3) < 1e-12}`;
    }


    // 9. Make functions available to other JavaScript files

    return {
        validate,
        convert,
        format,
        slip,
        precision,
        labels,
        units
    };

})();


// 10. Export the engine for Node.js automated testing

if (typeof module !== 'undefined') {
    module.exports = MeasureMate;
}