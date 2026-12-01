export default {
  "title": "AJAX and JSON",
  "lessons": "169–178",
  "exercises": [
    {
      "id": "read-record",
      "title": "Read a JSON record",
      "prompt": "Parse the JSON text and assign the nested city string to a variable named city.",
      "starter": "const raw = '{\"station\":{\"id\":5,\"city\":\"Giza\"}}';\n// Parse the text and read the city.",
      "check": "city",
      "expected": "Giza",
      "hint": "Use JSON.parse before reading station.city."
    },
    {
      "id": "store-preferences",
      "title": "Save display preferences",
      "prompt": "Write savePreferences(theme, size). Return JSON text with the fields theme and size. Keep size a number.",
      "starter": "function savePreferences(theme, size) {\n  // Serialize the two preferences.\n}",
      "check": "(() => { const raw = savePreferences('night', 18); const data = JSON.parse(raw); return [typeof raw, data.theme, data.size]; })()",
      "expected": [
        "string",
        "night",
        18
      ],
      "hint": "JSON.stringify converts a JavaScript object to text."
    },
    {
      "id": "request-catalog",
      "title": "Read a callback response",
      "prompt": "The supplied requestCatalog simulates a completed request and passes a status and response text to your callback. Write receiveCatalog(status, text). For status 200, log each title. For other statuses, log Unavailable.",
      "starter": "function requestCatalog(callback) {\n  callback(200, '[{\"title\":\"Ink\"},{\"title\":\"Clay\"}]');\n}\nfunction receiveCatalog(status, text) {\n  // Handle the response here.\n}\nrequestCatalog(receiveCatalog);\nreceiveCatalog(404, '');",
      "check": "output",
      "expected": [
        "Ink",
        "Clay",
        "Unavailable"
      ],
      "hint": "Check the status before parsing the JSON. Loop through the array on success."
    }
  ],
  "project": {
    "title": "Neighborhood bookmobile",
    "brief": "Request a local JSON timetable and list the bookmobile stops on screen.",
    "steps": [
      "On button click, send an XMLHttpRequest GET for ./stops.json and display a loading message.",
      "On a successful HTTP response, parse the returned text and render every stop's place and time.",
      "Handle a missing file or a network error with a short visible message. Reloading the list should replace the old entries."
    ],
    "example": "The first listed stop should be Library Square at 09:00. Clicking again should still show three stops."
  }
};
