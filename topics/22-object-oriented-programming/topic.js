export default {
  "title": "Object-Oriented Programming",
  "lessons": "147–158",
  "exercises": [
    {
      "id": "reading-goal",
      "title": "Model a reading goal",
      "prompt": "Finish ReadingGoal. Store title and pages, then return a description such as Tides: 30 pages from describe().",
      "starter": "class ReadingGoal {\n  constructor(title, pages) {\n    // Store both values on this instance.\n  }\n  describe() {\n    // Return the label.\n  }\n}",
      "check": "[new ReadingGoal('Tides', 30).describe(), new ReadingGoal('Dunes', 8).describe()]",
      "expected": [
        "Tides: 30 pages",
        "Dunes: 8 pages"
      ],
      "hint": "Use this.title and this.pages in both methods."
    },
    {
      "id": "express-pass",
      "title": "Extend a pass",
      "prompt": "Define ExpressPass as a subclass of Pass. Its label() should use the parent label and add \" (Express)\".",
      "starter": "class Pass {\n  constructor(name) { this.name = name; }\n  label() { return this.name; }\n}\n// Define ExpressPass here.",
      "check": "[new ExpressPass('Maha') instanceof Pass, new ExpressPass('Maha').label()]",
      "expected": [
        true,
        "Maha (Express)"
      ],
      "hint": "Use extends and call super.label() in the child method."
    },
    {
      "id": "meter",
      "title": "Protect a meter reading",
      "prompt": "Build a Meter with a private #value starting at zero, a getter named value, and add(amount). Accept positive numbers and ignore zero or negative values.",
      "starter": "class Meter {\n  // Declare the field, getter, and method.\n}",
      "check": "(() => { const m = new Meter(); m.add(4); m.add(-2); m.add(1); return [m.value, Object.keys(m)]; })()",
      "expected": [
        5,
        []
      ],
      "hint": "Declare #value in the class body. A getter lets callers read m.value."
    }
  ],
  "project": {
    "title": "Bike dock",
    "brief": "Model a dock with a fixed number of bikes and update its display as bikes leave and return.",
    "steps": [
      "Create a BikeDock class with capacity and private available-bike state. Start with three bikes.",
      "Add methods to borrow and return one bike, keeping the count between zero and capacity.",
      "Connect both buttons to one instance. Show availability after each click and disable an impossible action."
    ],
    "example": "After borrowing all three bikes, the display should show 0 of 3 and Borrow should be disabled."
  }
};
