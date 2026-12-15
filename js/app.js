// 1. Get HTML elements by their ID

const $ = id => document.getElementById(id);

const fields = ['feet', 'kg', 'litres'];

let currentSlip = '';


// 2. Clear previous conversion results

function clearResults() {
    currentSlip = '';

    $('cards').textContent = 'Enter quantities to generate results.';
    $('slip').textContent = 'No conversion yet.';

    $('copy').disabled = true;
    $('print').disabled = true;

    $('error').textContent = '';
    $('status').textContent = '';
}


// 3. Handle form submission and unit conversion

$('form').addEventListener('submit', event => {

    event.preventDefault();

    clearResults();

    try {
        const result = MeasureMate.convert(
            ...fields.map(id => $(id).value)
        );

        $('cards').replaceChildren();


        // Generate conversion result cards

        result.values.forEach((n, i) => {

            const card = document.createElement('div');
            card.className = 'result';

            const label = document.createElement('small');
            const value = document.createElement('strong');

            label.textContent = MeasureMate.labels[i];

            value.textContent = `${MeasureMate.format(n)} ${MeasureMate.units[i]}`;

            card.append(label, value);

            $('cards').append(card);
        });


        // Generate and display the conversion slip

        currentSlip = MeasureMate.slip(result);

        $('slip').textContent = currentSlip;


        // Enable Copy and Print buttons

        $('copy').disabled = false;
        $('print').disabled = false;

    } catch (error) {

        $('error').textContent = error.message;

    }
});


// 4. Reset the form and results

$('form').addEventListener('reset', clearResults);


// 5. Load sample input values

$('sample').addEventListener('click', () => {

    fields.forEach((id, i) => {

        $(id).value = [10, 5, 20][i];

    });

    $('form').requestSubmit();

});


// 6. Run the console-based converter

$('console').addEventListener('click', runConsoleConverter);


// 7. Copy the conversion slip

$('copy').addEventListener('click', async () => {

    try {

        await navigator.clipboard.writeText(currentSlip);

        $('status').textContent = 'Slip copied.';

    } catch {

        $('status').textContent =
            'Clipboard unavailable. Select and copy the slip manually.';

    }
});


// 8. Print the conversion slip

$('print').addEventListener('click', () => {

    window.print();

});


// 9. Display floating-point precision demonstration

$('precision').textContent = MeasureMate.precision();