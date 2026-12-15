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
Total: 22 passed, 0 failed. See results/test_results.txt for actual TAP output. Student browser screenshots now verify typical, zero and empty-input cases and console output.


## Student verification — 15 December 2026
Live GitHub Pages site opened successfully. Student supplied seven screenshots verifying overview, all seven sample conversions, prompt-based console output, floating-point precision, zero, empty input rejection and PowerShell tests (22 passed, 0 failed). All seven PNG files were verified present in GitHub. Copy and print were subsequently confirmed working by the student.
