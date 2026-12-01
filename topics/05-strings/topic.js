export default {
  title: "Strings and Methods",
  lessons: "27–30",
  exercises: [
    {
      id: "clean-tag",
      title: "Clean a topic tag",
      prompt: "Remove whitespace from both ends and turn the tag into lowercase. Store it in cleanTag.",
      starter: "const rawTag = \"  JaVaScRiPt  \";\n// Declare cleanTag here.",
      check: "cleanTag",
      expected: "javascript",
      hint: "You can call a second string method on the result of the first."
    },
    {
      id: "route-prefix",
      title: "Extract a route prefix",
      prompt: "Take the part of route before its first hyphen. Store it in prefix.",
      starter: "const route = \"NORTH-17B\";\n// Declare prefix here.",
      check: "prefix",
      expected: "NORTH",
      hint: "Find the position of the hyphen and use it as the end of a slice."
    },
    {
      id: "find-word",
      title: "Find a keyword",
      prompt: "Check whether the message contains the search word, ignoring letter case. Store a boolean in found.",
      starter: "const message = \"New Audio Guide\";\nconst search = \"AUDIO\";\n// Declare found here.",
      check: "found",
      expected: true,
      hint: "Put the message and search term in the same case before checking includes()."
    }
  ],
  project: {
    title: "Museum label maker",
    brief: "Clean a catalog code and an exhibit title for a museum label.",
    steps: [
      "Trim whitespace around the supplied code and title.",
      "Create an uppercase gallery prefix from the part of the code before its hyphen.",
      "Show the trimmed title and the prefix on the label. Try a longer prefix to check that the split still works."
    ],
    example: "For “  garden-08 ” and “  Blue Iris  ”, the label should show GARDEN and Blue Iris."
  }
};
