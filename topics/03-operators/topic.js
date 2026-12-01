export default {
  title: "Operators",
  lessons: "18–22",
  exercises: [
    {
      id: "order-total",
      title: "Calculate an order",
      prompt: "Calculate total for the given quantity and unit price, then add the delivery fee once.",
      starter: "const quantity = 3;\nconst unitPrice = 20;\nconst delivery = 5;\n// Declare total here.",
      check: "total",
      expected: 65,
      hint: "Multiply price by quantity before adding delivery."
    },
    {
      id: "numeric-input",
      title: "Combine two readings",
      prompt: "Both readings arrive as text. Convert them to numbers and store their sum in combined.",
      starter: "const morning = \"18\";\nconst evening = \"24\";\n// Declare combined here.",
      check: "combined",
      expected: 42,
      hint: "Unary plus converts a numeric string before you add it."
    },
    {
      id: "leftover-tiles",
      title: "Find the leftover tiles",
      prompt: "Fill as many complete rows as you can. Store the number of tiles left over in looseTiles.",
      starter: "const tiles = 53;\nconst perRow = 8;\n// Declare looseTiles here.",
      check: "looseTiles",
      expected: 5,
      hint: "The remainder operator gives the part that will not fill a whole row."
    }
  ],
  project: {
    title: "Print shop receipt",
    brief: "Calculate the subtotal, discount, and amount due for a print order.",
    steps: [
      "Use the unit price and quantity in script.js to calculate the subtotal.",
      "Subtract the voucher amount from the subtotal to get the amount due.",
      "Fill the two receipt lines. Try changing the inputs and refreshing the page."
    ],
    example: "Three prints at 20 with a voucher of 5 should display a subtotal of 60 and a total of 55."
  }
};
