export default {
  "title": "Destructuring",
  "lessons": "115–122",
  "exercises": [
    {
      "id": "unpack-route",
      "title": "Unpack a route",
      "prompt": "Use array destructuring to assign the first stop to origin and the third to destination. Skip the middle stop.",
      "starter": "const stops = [\"Aswan\", \"Luxor\", \"Cairo\"];\n// Declare origin and destination here.",
      "check": "[origin, destination]",
      "expected": [
        "Aswan",
        "Cairo"
      ],
      "hint": "Leave an empty position between two commas."
    },
    {
      "id": "read-badge",
      "title": "Read a library badge",
      "prompt": "Use object destructuring to rename name to holder and give level the default value \"Reader\".",
      "starter": "const badge = { name: \"Rana\" };\n// Declare holder and level here.",
      "check": "[holder, level]",
      "expected": [
        "Rana",
        "Reader"
      ],
      "hint": "A colon renames an object property. An equals sign provides its default."
    },
    {
      "id": "summarize-session",
      "title": "Summarize a study session",
      "prompt": "Write sessionLabel with a destructured parameter. Read the nested subject and minutes. Default minutes to 15 when missing. Return a label like CSS (20 min).",
      "starter": "function sessionLabel(/* destructure the session here */) {\n  // Return the formatted label.\n}",
      "check": "[sessionLabel({ course: { subject: 'CSS' }, minutes: 20 }), sessionLabel({ course: { subject: 'JS' } })]",
      "expected": [
        "CSS (20 min)",
        "JS (15 min)"
      ],
      "hint": "In a parameter pattern, course: { subject } extracts the nested subject."
    }
  ],
  "project": {
    "title": "Reading ticket",
    "brief": "Build a ticket that shows the selected book, author, and pickup shelf.",
    "steps": [
      "Read the selected book from the supplied catalog.",
      "Destructure the nested author name and give a missing shelf the default value Desk.",
      "Show all three fields on the ticket whenever the selection changes."
    ],
    "example": "Selecting Palm Notes should show Palm Notes · Hala Said · Desk."
  }
};
