export default {
  title: "Comparison and Logical Operators",
  lessons: "31–32",
  exercises: [
    {
      id: "ticket-match",
      title: "Match ticket codes",
      prompt: "Return true only when the submitted code and stored code have both the same value and the same type.",
      starter: "function matchesCode(submitted, stored) {\n  // Write your answer here.\n}",
      check: "[matchesCode(\"12\", 12), matchesCode(12, 12), matchesCode(\"A\", \"B\")]",
      expected: [false, true, false],
      hint: "Strict equality compares type as well as value."
    },
    {
      id: "access-window",
      title: "Check the entry window",
      prompt: "Return true for hours from 9 through 16 inclusive, provided the gallery is open.",
      starter: "function canEnter(hour, isOpen) {\n  // Write your answer here.\n}",
      check: "[canEnter(9, true), canEnter(16, true), canEnter(17, true), canEnter(12, false), canEnter(8, true)]",
      expected: [true, true, false, false, false],
      hint: "All three conditions must hold at the same time."
    },
    {
      id: "shipping-waiver",
      title: "Waive the delivery fee",
      prompt: "Return true if the customer is a member or their order is at least 50, unless it is an express delivery. Express orders always pay the fee.",
      starter: "function shipsFree(isMember, total, express) {\n  // Write your answer here.\n}",
      check: "[shipsFree(true, 5, false), shipsFree(false, 50, false), shipsFree(true, 80, true), shipsFree(false, 49, false)]",
      expected: [true, true, false, false],
      hint: "Group the two ways to qualify in parentheses, then require express to be false."
    }
  ],
  project: {
    title: "Workshop entry check",
    brief: "Create the admission rule for a workshop and try it with the supplied controls.",
    steps: [
      "A guest may enter if they are at least 16 and have a ticket or a staff pass.",
      "Replace the placeholder inside canEnter with one boolean expression.",
      "Change the age and checkboxes. Try a 15-year-old with a ticket and a 16-year-old with a staff pass."
    ],
    example: "At age 16 with a staff pass, admission is allowed. At age 15 with either credential, admission is denied."
  }
};
