export default {
  title: "Higher-order functions",
  lessons: "71–78",
  exercises: [
    {
      id: "credits",
      title: "Convert credits",
      prompt: "Complete doubleCredits using map. Return a new array with every value doubled. Leave the input array untouched.",
      starter: "function doubleCredits(credits) {\n  // Map each value to its new amount.\n}\n",
      check: "(() => { const original = [2, 0, 5]; return [doubleCredits(original), original, doubleCredits([])]; })()",
      expected: [[4, 0, 10], [2, 0, 5], []],
      hint: "Return the result of credits.map and give map a callback that transforms one value."
    },
    {
      id: "entry-list",
      title: "Filter the guest list",
      prompt: "Use filter in namedGuests to return names with at least four characters. Preserve the order of qualifying names.",
      starter: "function namedGuests(names) {\n  // Keep the qualifying names.\n}\n",
      check: "[namedGuests(['Jo', 'Maya', 'Ed', 'Salma']), namedGuests([]), namedGuests(['Ali'])]",
      expected: [["Maya", "Salma"], [], []],
      hint: "The callback passed to filter should return true for a name you want to keep."
    },
    {
      id: "cart-total",
      title: "Reduce a cart",
      prompt: "Use reduce in cartTotal to add up the item prices. Empty carts should cost 0.",
      starter: "function cartTotal(prices) {\n  // Reduce the prices to one number.\n}\n",
      check: "[cartTotal([5, 9, 2]), cartTotal([]), cartTotal([2.5, 1.5])]",
      expected: [16, 0, 4],
      hint: "Supply 0 as the initial value after your reduce callback."
    }
  ],
  project: {
    title: "Reading time report",
    brief: "Turn a reading log into a report with filter, map, and reduce.",
    steps: [
      "Filter the session lengths to keep sessions of at least 10 minutes.",
      "Map the remaining lengths to display labels such as '15 min'.",
      "Reduce the qualifying lengths to a total starting from 0. Print the labels and total, then try an empty log."
    ],
    example: "For [5, 15, 25, 8], the labels are ['15 min', '25 min'] and the total is 40."
  }
};
