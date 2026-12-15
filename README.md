# Case Study No. 27 – MEASUREMATE – UNIT CONVERTER FOR A HARDWARE-SHOP COUNTER
**Tirth Kishor Jagtap | Roll 38 | MCA Semester I | Batch 2026–2028 | ITM Skills University | Full Stack Development – I**

## Problem and objective
Hardware-shop staff need fast, consistent conversions instead of manual arithmetic. MeasureMate reads length, mass and volume, validates quantities and produces an aligned conversion slip.

## Screenshot
Pending genuine local browser capture. See [capture instructions](screenshots/README.md). After capture add `![Sample conversions and rounding](screenshots/02_Sample_Conversions.png)` here.

## Technical information
HTML5, CSS3, vanilla JavaScript; no dependencies or backend. Named constants store all factors. Multiplication and division perform conversions. Template literals interpolate values, padEnd aligns labels, toFixed(3) formats output, and Math.abs demonstrates tolerance-based comparisons. The console mode uses prompt() and console.log(); the optional responsive form shares the same engine and provides copy, print and reset.

## Run
Extract the folder and open index.html in Chrome or Edge. Click Load sample values. For compulsory console mode press F12, choose Console, click Run Console Converter and enter 10, 5, 20. No prompts open automatically. If local browser restrictions occur, run `python -m http.server 8000` from the project folder and open http://localhost:8000. For tests install Node.js if needed and run `npm test` (no npm install needed). In PowerShell if npm.ps1 is blocked use `npm.cmd test`.

## Structure
- index.html — website
- css/styles.css — responsive and print styles
- js/converter.js — constants, validation, conversions and slip
- js/console-converter.js — mandatory prompts and console output
- js/app.js — DOM events
- tests/ — automated tests
- docs/ — academic documentation and viva
- results/ — actual Node execution logs
- screenshots/ — capture instructions

## Task 1 — Actual sample engine output
```
MEASUREMATE
Hardware-Shop Unit Conversion Slip
----------------------------------------
Inputs: 10.000 ft | 5.000 kg | 20.000 L
LENGTH
Metres                3.048 m
Centimetres           304.800 cm
Inches                120.000 in
MASS
Pounds                11.023 lb
Grams                 5000.000 g
VOLUME
US gallons            5.283 US gal
Millilitres           20000.000 mL
0.30000000000000004
0.1 + 0.2 = 0.30000000000000004
toFixed(3) = 0.300
Strict equality: false
Within tolerance: true

```

# Task 2 — Manual verification
Inputs: 10 ft, 5 kg, 20 L.
| Output | Substitution | Mathematical value | Display |
|---|---|---|---|
| Metres | 10 × 0.3048 | 3.048 | 3.048 m |
| Centimetres | 3.048 × 100 | 304.8 | 304.800 cm |
| Inches | 304.8 ÷ 2.54 | 120 | 120.000 in |
| Pounds | 5 × 2.20462 | 11.0231 | 11.023 lb |
| Grams | 5 × 1000 | 5000 | 5000.000 g |
| US gallons | 20 ÷ 3.78541 | approximately 5.283444 | 5.283 US gal |
| Millilitres | 20 × 1000 | 20000 | 20000.000 mL |
The pounds result demonstrates rounding; raw values remain numeric.
# Analytical questions
## Q1. Why named constants?
They identify the meaning of each factor, improve readability and consistency, avoid repeated magic numbers, and allow one controlled change instead of editing every formula.
## Q2. Floating-point errors and toFixed()
JavaScript Number uses IEEE 754 double-precision binary floating point. Fractions such as 0.1 cannot be represented exactly in binary. Thus 0.1 + 0.2 evaluates to 0.30000000000000004, and strict equality with 0.3 is false. toFixed(3) returns the string "0.300"; it does not change the stored number. Math.abs(sum - 0.3) < 1e-12 is true for this example. Keep intermediate values unrounded and format only the final output. The shop sees three decimals, but the conversion factors and binary representation still limit accuracy.
## Q3. Limitations of prompt()
Blocking modal dialogs interrupt workflow, provide limited input controls and accessibility, require repeated interaction, leave no persistent visible slip, and are difficult to integrate with billing systems. A labeled responsive form, reusable conversion functions, validation, visible results and printable slips improve usability. Future billing integration and accessible feedback could extend this project.
# Task 4 — Executed Node tests
| Case | Expected | Actual | Status |
|---|---|---|---|
| 10 ft, 5 kg, 20 L | All seven sample outputs | All seven matched | PASS (7 tests) |
| 0,0,0 | Seven zero values | Seven zeros | PASS |
| Decimal 0.5 ft | 0.152 m | 0.152 m | PASS |
| Empty, whitespace, abc, 12abc, negative, null, NaN, Infinity, undefined | Reject each in each input position | Exceptions | PASS (9 tests) |
| Overflow | Reject | Exception | PASS |
| Printable range | Reject ≥ 1e21 | Exception | PASS |
| Slip | Exact units and aligned labels | Matched | PASS |
| Precision | Raw sum, false equality, tolerance true, formatted string | Matched | PASS |
Total: 22 passed, 0 failed. See results/test_results.txt for actual TAP output. Browser interactions remain unverified because navigation was blocked by environment policy.

## Outcome and limitations
All seven conversions and display strings passed automated tests. Zero is valid; negatives and invalid inputs are rejected. Very large values are rejected to preserve fixed-decimal formatting. No intermediate rounding is applied. The website is implemented but browser verification and screenshots are pending. Future work: billing integration, persistent slips and further accessibility testing.

## Publication and AI disclosure
Source code published in this public GitHub repository. GitHub Pages deployment and genuine browser screenshots are pending. AI assisted in implementation, tests and documentation; student review and local verification are required. See docs/AI_Verification_Log.md and docs/Requirement_Checklist.md.