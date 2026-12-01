export default {
  title: "Function parameters",
  lessons: "57–63",
  exercises: [
    {
      id: "ticket-total",
      title: "Price a booking",
      prompt: "Complete ticketTotal so it returns the total price of a booking. The first parameter is the seat count and the second is the price per seat.",
      starter: "function ticketTotal(seats, pricePerSeat) {\n  // Return the booking total.\n}\n",
      check: "[ticketTotal(3, 12), ticketTotal(0, 9), ticketTotal(2, 4.5)]",
      expected: [36, 0, 9],
      hint: "Use return to send a value back to the caller."
    },
    {
      id: "guest-label",
      title: "Greet a guest",
      prompt: "Complete greet so greet('Farah') returns 'Hello, Farah!' and a call without a name returns 'Hello, guest!'. Use a default parameter.",
      starter: "function greet(name) {\n  // Build the greeting.\n}\n",
      check: "[greet('Farah'), greet(), greet('Jo')]",
      expected: ["Hello, Farah!", "Hello, guest!", "Hello, Jo!"],
      hint: "You can set a default value in the parameter list."
    },
    {
      id: "sum-orders",
      title: "Add any number of orders",
      prompt: "Complete sumOrders using a rest parameter. Return the sum of every number passed in, or 0 when there are none.",
      starter: "function sumOrders(...amounts) {\n  // Add all supplied amounts.\n}\n",
      check: "[sumOrders(), sumOrders(4, 5, 6), sumOrders(2.5, -1)]",
      expected: [0, 15, 1.5],
      hint: "The rest parameter collects the arguments into an array you can loop over."
    }
  ],
  project: {
    title: "Postage desk",
    brief: "Write reusable functions to quote a package with optional extras.",
    steps: [
      "Complete basePostage(weight, rate) with a default rate of 3 per kilogram.",
      "Complete extrasTotal(...fees) for zero or more extra fees.",
      "Complete quote(weight, ...fees) by combining the two functions. Print the example quote and try another package."
    ],
    example: "quote(2, 1, 4) returns 11. A two-kilogram package with no extras costs 6."
  }
};
