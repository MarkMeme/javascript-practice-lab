export default {
  title: "Objects",
  lessons: "79–85",
  exercises: [
    {
      id: "kit-card",
      title: "Build a kit record",
      prompt: "Complete makeKit so it returns an object with name and stock properties taken from the two parameters.",
      starter: "function makeKit(name, stock) {\n  // Return the record.\n}\n",
      check: "(() => { const kit = makeKit('Sketch', 4); const empty = makeKit('Ink', 0); return [kit.name, kit.stock, empty.name, empty.stock]; })()",
      expected: ["Sketch", 4, "Ink", 0],
      hint: "Write an object literal with a named property for each parameter."
    },
    {
      id: "field-reader",
      title: "Read a chosen field",
      prompt: "Write readField so the caller can choose a property by passing its name as a string, including names with spaces.",
      starter: "function readField(record, fieldName) {\n  // Read the selected property.\n}\n",
      check: "[readField({ color: 'red' }, 'color'), readField({ 'seat count': 12 }, 'seat count')]",
      expected: ["red", 12],
      hint: "Square brackets can use the current value of fieldName as a property name."
    },
    {
      id: "stock-method",
      title: "Restock through a method",
      prompt: "Give bin a restock(amount) method. Increase the bin's count by amount and return the new count on every call.",
      starter: "const bin = {\n  count: 2,\n  restock(amount) {\n    // Update this object's count.\n  }\n};\n",
      check: "[bin.restock(3), bin.restock(4), bin.count]",
      expected: [5, 9, 9],
      hint: "Inside a method invoked as bin.restock(...), this refers to bin."
    }
  ],
  project: {
    title: "Tool library",
    brief: "Model a lending shelf with an object that can lend and receive tools.",
    steps: [
      "Add borrow() to the shelf object. Decrease available by one if possible and return true when the loan succeeds.",
      "Add giveBack() to increase available by one and return the new quantity.",
      "Print the results of three loan attempts followed by one return. Inspect the shelf's final available count."
    ],
    example: "A shelf starting with two tools returns true, true, false for three borrow calls. One giveBack then returns 1."
  }
};
