# Viva preparation — Case 27
## 30-second introduction
My project is MeasureMate, a hardware-shop unit converter. It converts feet, kilograms and litres into seven related units. It uses named constants, input validation and three-decimal formatting. The mandatory prompt-based program prints an aligned console slip, while the optional website uses the same conversion functions.
## One-minute explanation
Counter staff normally calculate conversions manually. MeasureMate accepts three quantities, validates them, multiplies or divides by fixed conversion factors, and formats the final values. The raw numbers are not rounded during calculations. The console uses prompt, console.log, template literals and padEnd. The website adds result cards, reset, copy and print. I also demonstrate why 0.1 + 0.2 is not exactly 0.3 and how toFixed formats the display. The Node test suite passed 22 tests; browser checks must be completed locally.
## Live demonstration
Open index.html; load sample values; explain the seven cards and slip. Open F12 Console and run console converter with 10,5,20. Show precision output, then zero and empty cases. Run npm test. Show source files and README.
## Files and functions
index.html: form and results. styles.css: layout and responsive styling. converter.js: validate, convert, format, slip, precision. console-converter.js: runConsoleConverter reads prompts and logs slip. app.js: DOM event handlers, reset, copy, print. tests/converter.test.js: assertions. See Manual_Verification.md for all seven calculations.
## Important questions

1. **What is JavaScript?** A programming language that adds behavior and logic to web pages.
2. **HTML?** Defines page structure.
3. **CSS?** Controls visual appearance and layout.
4. **Frontend vs backend?** Frontend runs in the browser; backend runs on a server. This project has no backend.
5. **const vs let vs var?** const cannot be reassigned; let can; var is function-scoped and older.
6. **Data types?** Number, string, boolean, null, undefined, object, bigint and symbol.
7. **String?** Text, such as a prompt response.
8. **Number?** Numeric value used in arithmetic.
9. **Boolean?** True or false.
10. **Arithmetic operators?** + - * / % perform calculations.
11. **Comparison operators?** === compares without coercion; < and > compare magnitude.
12. **Logical operators?** && means and, || means or, ! means not.
13. **Function?** Reusable block of logic.
14. **Parameter vs argument?** Parameter is a named input; argument is the actual supplied value.
15. **return?** Sends a result back to the caller.
16. **Conditional?** if chooses code based on a condition.
17. **Template literal?** Backtick string with ${expression} interpolation.
18. **prompt()?** Browser dialog returning text or null on cancel.
19. **console.log()?** Prints to developer console.
20. **Number()?** Converts a value into a number; empty text becomes zero, so validate first.
21. **parseFloat()?** Parses numeric prefix; 12abc becomes 12, so not sufficient alone.
22. **NaN?** Not a Number, an invalid numeric result.
23. **null?** Intentional absence of a value; prompt cancel returns null.
24. **Number.isFinite()?** Checks whether a value is a finite number.
25. **Math object?** Built-in mathematical utilities.
26. **Math.abs()?** Absolute value; used to compare numeric differences.
27. **Math.round()?** Rounds to nearest integer; not used in main conversion.
28. **toFixed()?** Returns a formatted string with requested decimal places.
29. **padEnd()?** Adds spaces to the right to align labels.
30. **Floating-point precision?** Binary numbers approximate some decimals; 0.1+0.2 is 0.30000000000000004.
31. **DOM?** Browser object representation of HTML.
32. **Event listener?** Runs a function when an event such as click occurs.
33. **Git vs GitHub?** Git tracks versions; GitHub hosts repositories.
34. **GitHub Pages?** Static website hosting from a repository.
35. **Why accept zero?** It is a valid boundary quantity and an official test.
36. **Why divide litres?** One gallon contains 3.78541 litres.
37. **Why named constants?** Readable, consistent, easy to maintain.
38. **Why no intermediate rounding?** It avoids accumulating rounding errors.
39. **Why prompt limitations?** Blocking dialogs and poor repeated-use experience.
40. **Why reject negatives?** Physical shop quantities are assumed non-negative.

## Live coding
- Feet to metres: `feet * FEET_TO_METRES`
- kg to grams: `kg * KG_TO_GRAMS`
- litres to gallons: `litres / US_GALLON_TO_LITRES`
- Two decimals: change DECIMAL_PLACES to 2 (update tests).
- Empty validation: `if (!value.trim()) throw Error("Required")` after checking null.
- Precision: `console.log(0.1 + 0.2)`
- Alignment: `label.padEnd(22)`

Memory: multiply to smaller units; divide when grouping into larger units, using the given factor. Feet → metres → centimetres → inches. kg → pounds/grams. litres → gallons/mL.

## Benefits and limitations
Fast consistent calculations, less manual arithmetic. No billing integration, no persistence, limited floating-point precision. Future integration and accessibility improvements.

# Analytical questions
## Q1. Why named constants?
They identify the meaning of each factor, improve readability and consistency, avoid repeated magic numbers, and allow one controlled change instead of editing every formula.
## Q2. Floating-point errors and toFixed()
JavaScript Number uses IEEE 754 double-precision binary floating point. Fractions such as 0.1 cannot be represented exactly in binary. Thus 0.1 + 0.2 evaluates to 0.30000000000000004, and strict equality with 0.3 is false. toFixed(3) returns the string "0.300"; it does not change the stored number. Math.abs(sum - 0.3) < 1e-12 is true for this example. Keep intermediate values unrounded and format only the final output. The shop sees three decimals, but the conversion factors and binary representation still limit accuracy.
## Q3. Limitations of prompt()
Blocking modal dialogs interrupt workflow, provide limited input controls and accessibility, require repeated interaction, leave no persistent visible slip, and are difficult to integrate with billing systems. A labeled responsive form, reusable conversion functions, validation, visible results and printable slips improve usability. Future billing integration and accessible feedback could extend this project.