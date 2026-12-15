/* Mandatory browser prompt and console implementation. No dialogs on load. */
function runConsoleConverter() {
  try {
    const feet = MeasureMate.validate(prompt('Length in feet:'), 'Length');
    const kg = MeasureMate.validate(prompt('Mass in kilograms:'), 'Mass');
    const litres = MeasureMate.validate(prompt('Volume in litres:'), 'Volume');
    const result = MeasureMate.convert(feet, kg, litres);
    console.log(MeasureMate.slip(result));
    console.log(0.1 + 0.2);
    console.log(MeasureMate.precision());
    return true;
  } catch (error) { console.log(error.message); alert(error.message); return false; }
}
