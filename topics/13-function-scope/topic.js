export default {
  title: "Function scope",
  lessons: "64–70",
  exercises: [
    {
      id: "local-label",
      title: "Keep a label local",
      prompt: "Give makeLabel a local variable named label. Return 'Shelf ' followed by shelfName and leave the outside label as 'Warehouse'.",
      starter: "const label = 'Warehouse';\n\nfunction makeLabel(shelfName) {\n  // Build and return the local label.\n}\n",
      check: "[makeLabel('C'), makeLabel('D'), label]",
      expected: ["Shelf C", "Shelf D", "Warehouse"],
      hint: "A variable declared inside the function can have the same name as one outside it."
    },
    {
      id: "score-bonus",
      title: "Read the outer value",
      prompt: "Complete scoreWithBonus. Its local function addBonus should read bonus from the enclosing function, then add it to score. Return the resulting number.",
      starter: "function scoreWithBonus(score, bonus) {\n  function addBonus(value) {\n    // Read bonus here.\n  }\n\n  // Use addBonus to calculate the result.\n}\n",
      check: "[scoreWithBonus(10, 3), scoreWithBonus(2, 0), scoreWithBonus(-2, 1)]",
      expected: [13, 2, -1],
      hint: "The inner function can use both its own parameter and variables declared in the enclosing scope."
    },
    {
      id: "make-tag",
      title: "Remember a prefix",
      prompt: "Complete makeTagger so it returns a function. The returned function should combine the remembered prefix, a hyphen, and the supplied number.",
      starter: "function makeTagger(prefix) {\n  // Return a function that accepts a number.\n}\n",
      check: "[makeTagger('BOX')(3), makeTagger('BIN')(14)]",
      expected: ["BOX-3", "BIN-14"],
      hint: "Return an inner function that uses prefix from the outer function."
    }
  ],
  project: {
    title: "Independent scorekeepers",
    brief: "Give two players separate scorekeepers using a private total inside each function call.",
    steps: [
      "Complete createScorekeeper(start) so each call owns a local total initialized from start.",
      "Return a function that adds points to its own total and returns the new score.",
      "Create two scorekeepers. Alternate updates and print the scores to demonstrate that they stay independent."
    ],
    example: "Starting Ana at 10 and Omar at 0, adding 2 to Ana, 4 to Omar, and 1 to Ana returns 12, 4, and 13."
  }
};
