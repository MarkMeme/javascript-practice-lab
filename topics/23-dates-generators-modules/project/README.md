# Study calendar

Build a calendar that lists three consecutive study dates using a separate JavaScript module. This project follows lessons 159–168 on dates, generators, and modules.

## Build it

1. In calendar.js, implement and export studyDays(start) as a generator yielding three YYYY-MM-DD strings starting on the input date.
2. Import the generator into script.js as a named export. Read the date input and render a list on submit.
3. Use UTC for all calculations and verify the result across the end of a month.

## Check your work

Starting on 2026-01-30 should give 2026-01-30, 2026-01-31, and 2026-02-01.

Run this project through the local HTTP server described in the main repository README. The browser loads script.js as a module.
