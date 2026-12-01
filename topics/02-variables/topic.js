export default {
  title: "Data Types and Variables",
  lessons: "10–17",
  exercises: [
    {
      id: "typed-ticket",
      title: "Create a ticket",
      prompt: "Create three variables for a museum ticket. Use the string \"Gallery\", the number 12, and the boolean false for the supplied names.",
      starter: "// Declare eventName, ticketPrice, and isSoldOut.",
      check: "[eventName, ticketPrice, isSoldOut]",
      expected: ["Gallery", 12, false],
      hint: "Text needs quotes. Numbers and boolean values can stand on their own."
    },
    {
      id: "type-label",
      title: "Inspect a shelf code",
      prompt: "A shelf code looks like a number. Store its JavaScript type name in codeType using typeof.",
      starter: "const shelfCode = \"204\";\n// Declare codeType here.",
      check: "codeType",
      expected: "string",
      hint: "Apply the typeof operator to the variable rather than reading its digits."
    },
    {
      id: "badge-text",
      title: "Assemble a name badge",
      prompt: "Build badgeText from the two supplied variables. The expected format is \"Rana | Designer\".",
      starter: "const attendee = \"Rana\";\nconst role = \"Designer\";\n// Declare badgeText here.",
      check: "badgeText",
      expected: "Rana | Designer",
      hint: "A template literal can insert a variable wherever you write ${variable}."
    }
  ],
  project: {
    title: "Learner profile card",
    brief: "Fill a profile card from JavaScript variables and compose a short introduction.",
    steps: [
      "Define variables for a name, a city, and a skill you are learning.",
      "Write a profile heading using the name and a sentence using the city and skill.",
      "Use the supplied elements to display both strings. Change the original variables and check the card again."
    ],
    example: "For Mona, Cairo, and JavaScript, show “Mona” and “Learning JavaScript in Cairo.”"
  }
};
