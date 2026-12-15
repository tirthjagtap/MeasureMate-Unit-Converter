// Console-based unit converter

function runConsoleConverter() {

    try {

        // 1. Take input and validate values

        const feet = MeasureMate.validate(
            prompt('Length in feet:'), 'Length'
        );

        const kg = MeasureMate.validate(
            prompt('Mass in kilograms:'), 'Mass'
        );

        const litres = MeasureMate.validate(
            prompt('Volume in litres:'), 'Volume'
        );


        // 2. Perform unit conversions

        const result = MeasureMate.convert(feet, kg, litres);


        // 3. Display the conversion slip

        console.log(MeasureMate.slip(result));


        // 4. Demonstrate floating-point precision

        console.log(0.1 + 0.2);

        console.log(MeasureMate.precision());


        // 5. Return successful execution

        return true;

    } catch (error) {

        // 6. Handle invalid inputs

        console.log(error.message);

        alert(error.message);

        return false;
    }
}