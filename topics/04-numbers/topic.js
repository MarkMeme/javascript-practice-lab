export default {
  title: "Numbers",
  lessons: "23–26",
  exercises: [
    {
      id: "read-distance",
      title: "Read a distance label",
      prompt: "Extract the decimal number from the start of the label and store it in distance.",
      starter: "const label = \"12.75 km\";\n// Declare distance here.",
      check: "distance",
      expected: 12.75,
      hint: "Use the parser that keeps the fractional part."
    },
    {
      id: "book-seats",
      title: "Reserve enough tables",
      prompt: "Each table seats six guests. Calculate tablesNeeded so every guest has a seat.",
      starter: "const guests = 38;\nconst seatsPerTable = 6;\n// Declare tablesNeeded here.",
      check: "tablesNeeded",
      expected: 7,
      hint: "Divide first, then round up to the nearest whole table."
    },
    {
      id: "price-display",
      title: "Format a price",
      prompt: "Use a number method to turn the price into a string with exactly two digits after the decimal point. Name it displayPrice.",
      starter: "const price = 9.5;\n// Declare displayPrice here.",
      check: "displayPrice",
      expected: "9.50",
      hint: "toFixed accepts the number of decimal places to keep."
    }
  ],
  project: {
    title: "Paint estimate",
    brief: "Estimate how many whole paint cans a room needs and format the total price.",
    steps: [
      "Calculate the number of cans needed by dividing wall area by coverage and rounding up.",
      "Multiply the can count by the price per can. Format the cost to two decimal places.",
      "Write your results into the cans and cost elements. Try a room whose area divides exactly by the coverage."
    ],
    example: "For 41 square metres, 12 square metres per can, and 8.50 per can, the estimate is 4 cans costing 34.00."
  }
};
