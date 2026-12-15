/* Shared conversion engine: works in a browser and in Node.js. */
const MeasureMate = (() => {
  const FEET_TO_METRES = 0.3048, INCH_TO_CENTIMETRES = 2.54,
    KG_TO_POUNDS = 2.20462, US_GALLON_TO_LITRES = 3.78541,
    METRES_TO_CENTIMETRES = 100, KG_TO_GRAMS = 1000,
    LITRES_TO_MILLILITRES = 1000, DECIMAL_PLACES = 3, LABEL_WIDTH = 22;
  /** Validate before Number(): empty strings otherwise become zero. */
  function validate(value, label) {
    if (value === null) throw Error(`${label}: cancelled.`);
    if (typeof value !== 'number' && typeof value !== 'string') throw Error(`${label}: enter a number.`);
    if (typeof value === 'string' && !value.trim()) throw Error(`${label}: input is required.`);
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) throw Error(`${label}: enter a finite non-negative number.`);
    return n === 0 ? 0 : n;
  }
  /** Return raw values; multiply or divide using named factors. */
  function convert(feet, kg, litres) {
    feet = validate(feet, 'Length'); kg = validate(kg, 'Mass'); litres = validate(litres, 'Volume');
    const metres = feet * FEET_TO_METRES, cm = metres * METRES_TO_CENTIMETRES;
    const values = [metres, cm, cm / INCH_TO_CENTIMETRES, kg * KG_TO_POUNDS, kg * KG_TO_GRAMS, litres / US_GALLON_TO_LITRES, litres * LITRES_TO_MILLILITRES];
    if (!values.every(Number.isFinite)) throw Error('Conversion overflow: use smaller quantities.');
    // toFixed switches to exponential notation at 1e21; reject outside slip range.
    if ([feet, kg, litres, ...values].some(n => n >= 1e21)) throw Error('Quantity exceeds the printable range.');
    return { inputs: [feet, kg, litres], values };
  }
  const labels = ['Metres','Centimetres','Inches','Pounds','Grams','US gallons','Millilitres'];
  const units = ['m','cm','in','lb','g','US gal','mL'];
  // toFixed returns a string, leaving the original number unchanged.
  const format = n => n.toFixed(DECIMAL_PLACES);
  function slip(result) {
    const [f,k,l] = result.inputs;
    const rows = ['MEASUREMATE','Hardware-Shop Unit Conversion Slip','----------------------------------------',`Inputs: ${format(f)} ft | ${format(k)} kg | ${format(l)} L`];
    result.values.forEach((n,i) => {
      if (i === 0 || i === 3 || i === 5) rows.push(['LENGTH','MASS','VOLUME'][i === 0 ? 0 : i === 3 ? 1 : 2]);
      rows.push(`${labels[i].padEnd(LABEL_WIDTH)}${format(n)} ${units[i]}`);
    });
    return rows.join('\n');
  }
  function precision() {
    const sum = 0.1 + 0.2;
    return `0.1 + 0.2 = ${sum}\ntoFixed(3) = ${format(sum)}\nStrict equality: ${sum === 0.3}\nWithin tolerance: ${Math.abs(sum - 0.3) < 1e-12}`;
  }
  return {validate, convert, format, slip, precision, labels, units};
})();
if (typeof module !== 'undefined') module.exports = MeasureMate;
