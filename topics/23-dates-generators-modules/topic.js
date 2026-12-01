export default {
  "title": "Dates, Generators, and Modules",
  "lessons": "159–168",
  "exercises": [
    {
      "id": "calendar-key",
      "title": "Make a calendar key",
      "prompt": "Write utcDay(date) to return a YYYY-MM-DD string using the UTC date.",
      "starter": "function utcDay(date) {\n  // Format the UTC date.\n}",
      "check": "[utcDay(new Date('2026-01-02T00:30:00Z')), utcDay(new Date('2026-01-02T23:45:00-02:00'))]",
      "expected": [
        "2026-01-02",
        "2026-01-03"
      ],
      "hint": "toISOString() starts with the UTC calendar date."
    },
    {
      "id": "ticket-stream",
      "title": "Generate ticket numbers",
      "prompt": "Write an infinite generator called tickets(start). Each call to next() should yield the next integer, beginning with start.",
      "starter": "function* tickets(start) {\n  // Yield one number per request.\n}",
      "check": "(() => { const stream = tickets(7); return [stream.next().value, stream.next().value, stream.next().value]; })()",
      "expected": [
        7,
        8,
        9
      ],
      "hint": "Put yield inside a loop and increment after each yield."
    },
    {
      "id": "combine-shifts",
      "title": "Delegate two shifts",
      "prompt": "Write a generator called shiftNames(morning, evening) that delegates first to morning, then to evening. Both arguments are arrays of names.",
      "starter": "function* shiftNames(morning, evening) {\n  // Delegate to each iterable.\n}",
      "check": "[[...shiftNames(['Lina'], ['Ali', 'Nour'])], [...shiftNames([], [])]]",
      "expected": [
        [
          "Lina",
          "Ali",
          "Nour"
        ],
        []
      ],
      "hint": "yield* forwards values from another iterable."
    }
  ],
  "project": {
    "title": "Study calendar",
    "brief": "Build a calendar that lists three consecutive study dates using a separate JavaScript module.",
    "steps": [
      "In calendar.js, implement and export studyDays(start) as a generator yielding three YYYY-MM-DD strings starting on the input date.",
      "Import the generator into script.js as a named export. Read the date input and render a list on submit.",
      "Use UTC for all calculations and verify the result across the end of a month."
    ],
    "example": "Starting on 2026-01-30 should give 2026-01-30, 2026-01-31, and 2026-02-01."
  }
};
