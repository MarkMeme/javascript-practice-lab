export default {
  "title": "Regular Expressions",
  "lessons": "134–146",
  "exercises": [
    {
      "id": "shelf-code",
      "title": "Validate a shelf code",
      "prompt": "Create a regular expression named shelfCode that matches exactly two uppercase ASCII letters, a dash, and three digits.",
      "starter": "// Declare shelfCode here.",
      "check": "['AB-204', 'Ab-204', 'AB-204x', 'XZ-000'].map(code => shelfCode.test(code))",
      "expected": [
        true,
        false,
        false,
        true
      ],
      "hint": "Anchor the start and end of the pattern. Use {2} and {3} to count characters."
    },
    {
      "id": "pluck-tags",
      "title": "Find all shelf tags",
      "prompt": "Extract every hashtag containing one or more ASCII letters from the note into an array named tags. Keep the # character.",
      "starter": "const note = \"Today: #Maps, #Art and #Code.\";\n// Create tags here.",
      "check": "tags",
      "expected": [
        "#Maps",
        "#Art",
        "#Code"
      ],
      "hint": "The g flag finds all matches. A character class can include both letter cases."
    },
    {
      "id": "tidy-heading",
      "title": "Clean a heading",
      "prompt": "Write tidyHeading to trim the text and collapse each run of whitespace into one space, including tabs and newlines.",
      "starter": "function tidyHeading(text) {\n  // Return the cleaned string.\n}",
      "check": "[tidyHeading('  Field\\t\\tnotes   today  '), tidyHeading(' A\\nB '), tidyHeading('   ')]",
      "expected": [
        "Field notes today",
        "A B",
        ""
      ],
      "hint": "Use a global pattern for one or more whitespace characters."
    }
  ],
  "project": {
    "title": "Shelf label inspector",
    "brief": "Make a tool for checking a batch of library shelf labels.",
    "steps": [
      "Split the entered text into lines and trim each line. Skip empty lines.",
      "Validate the whole label against the rule printed on the page.",
      "List each nonempty label as valid or invalid and report the two totals."
    ],
    "example": "For AB-007, ab-007, and ZY-100 on separate lines, show two valid labels and one invalid label."
  }
};
