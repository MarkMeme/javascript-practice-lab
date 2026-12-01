export default {
  title: "If Conditions",
  lessons: "33–37",
  exercises: [
    {
      id: "stock-level",
      title: "Label the shelf",
      prompt: "Return \"Empty\" for zero items, \"Low\" for one through four, and \"Available\" for five or more. Assume a nonnegative count.",
      starter: "function stockLabel(count) {\n  // Write your answer here.\n}",
      check: "[stockLabel(0), stockLabel(1), stockLabel(4), stockLabel(5)]",
      expected: ["Empty", "Low", "Low", "Available"],
      hint: "Handle zero first, then check the upper limit for low stock."
    },
    {
      id: "screening",
      title: "Choose a screening",
      prompt: "Before 17:00, return \"Matinee\". From 17:00 onward, members get \"Member evening\" and everyone else gets \"Evening\". Use the hour as a whole number.",
      starter: "function screening(hour, isMember) {\n  // Write your answer here.\n}",
      check: "[screening(16, true), screening(17, true), screening(17, false), screening(9, false)]",
      expected: ["Matinee", "Member evening", "Evening", "Matinee"],
      hint: "First choose the time period. Only evening screenings need a membership check."
    },
    {
      id: "capacity-default",
      title: "Preserve a zero limit",
      prompt: "Return the supplied capacity, or 12 if it is null or undefined. A capacity of zero means the session is closed and must stay zero.",
      starter: "function capacityOrDefault(capacity) {\n  // Write your answer here.\n}",
      check: "[capacityOrDefault(0), capacityOrDefault(null), capacityOrDefault(undefined), capacityOrDefault(4)]",
      expected: [0, 12, 12, 4],
      hint: "The nullish coalescing operator only falls back for null and undefined."
    }
  ],
  project: {
    title: "Reading challenge badge",
    brief: "Award a badge based on how many books a reader has finished.",
    steps: [
      "Return “Start” for zero books and “Explorer” for one through four books.",
      "Return “Reader” for five through nine and “Bookworm” for ten or more.",
      "Submit a few counts, especially 0, 4, 5, 9, and 10. Make sure every boundary gives the right badge."
    ],
    example: "Four books earn Explorer, five earn Reader, and ten earn Bookworm."
  }
};
