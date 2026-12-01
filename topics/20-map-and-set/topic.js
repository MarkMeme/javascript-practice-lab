export default {
  "title": "Map and Set",
  "lessons": "123–133",
  "exercises": [
    {
      "id": "guest-list",
      "title": "Build a guest list",
      "prompt": "Create an array named guests with each name appearing once. Preserve the order of first arrival.",
      "starter": "const arrivals = [\"Lina\", \"Omar\", \"Lina\", \"Hana\", \"Omar\"];\n// Build guests here.",
      "check": "guests",
      "expected": [
        "Lina",
        "Omar",
        "Hana"
      ],
      "hint": "A Set keeps its insertion order. Spread its values into an array."
    },
    {
      "id": "tally-books",
      "title": "Count borrowed books",
      "prompt": "Create a Map named counts. For each title, store how often it appears in the loans list.",
      "starter": "const loans = [\"Tides\", \"Dunes\", \"Tides\", \"Tides\", \"Dunes\"];\n// Create and populate counts here.",
      "check": "[counts.get('Dunes'), counts.get('Tides'), counts.size]",
      "expected": [
        2,
        3,
        2
      ],
      "hint": "Read the old count with get, use zero for a missing title, then set the new count."
    },
    {
      "id": "check-supplies",
      "title": "Check the packing list",
      "prompt": "Write hasSupplies. Return true when every required item appears in the available array. Treat an empty requirement list as complete.",
      "starter": "function hasSupplies(required, available) {\n  // Create a Set for fast membership checks.\n}",
      "check": "[hasSupplies(['pen', 'map'], ['map', 'pen', 'pen']), hasSupplies(['torch'], ['map']), hasSupplies([], [])]",
      "expected": [
        true,
        false,
        true
      ],
      "hint": "Use every on the required array and has on the Set."
    }
  ],
  "project": {
    "title": "Workshop check-in",
    "brief": "Count visits while keeping one roster entry per attendee.",
    "steps": [
      "Trim each submitted name and ignore a blank name.",
      "Use a Set for the first-arrival order and a Map for each person's visit count.",
      "Render the roster and the total number of unique people after every check-in."
    ],
    "example": "Enter Salma, Ali, then Salma again. Two people should appear, with two visits for Salma."
  }
};
