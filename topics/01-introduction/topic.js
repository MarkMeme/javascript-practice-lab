export default {
  title: "Introduction",
  lessons: "1–9",
  exercises: [
    {
      id: "first-message",
      title: "Send a signal",
      prompt: "Print the exact message \"Console online\" once.",
      starter: "// Print your first message here.",
      check: "output",
      expected: ["Console online"],
      hint: "Put the text between quotes inside console.log()."
    },
    {
      id: "quiet-debug",
      title: "Silence a debug message",
      prompt: "The middle line is a temporary test. Turn it into a comment so only \"Start\" and \"Ready\" appear, in that order.",
      starter: "console.log(\"Start\");\nconsole.log(\"Temporary test\");\nconsole.log(\"Ready\");",
      check: "output",
      expected: ["Start", "Ready"],
      hint: "Place two forward slashes at the beginning of the line you want JavaScript to skip."
    },
    {
      id: "repair-label",
      title: "Repair the station label",
      prompt: "A missing quote stops both messages from printing. Repair the first line. Keep the apostrophe and the second message.",
      starter: "console.log(\"Today's station);\nconsole.log(\"Platform 2\");",
      check: "output",
      expected: ["Today's station", "Platform 2"],
      hint: "The opening and closing double quotes belong on opposite sides of the whole message."
    }
  ],
  project: {
    title: "Station announcement",
    brief: "Prepare the arrival board and a console announcement for a small train station.",
    steps: [
      "Open the project page and your browser console.",
      "In script.js, write the train destination into the supplied destination element and the departure time into the time element.",
      "Log one matching departure announcement. Refresh the page and compare the board and the console."
    ],
    example: "With Luxor and 08:40, the board shows Luxor and 08:40, and the console prints “Train to Luxor leaves at 08:40.”"
  }
};
