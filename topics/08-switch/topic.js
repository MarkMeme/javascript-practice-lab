export default {
  title: "Switch Statements",
  lessons: "38–39",
  exercises: [
    {
      id: "tool-label",
      title: "Label an editing tool",
      prompt: "Use switch to map \"p\" to \"Pen\", \"e\" to \"Eraser\", and \"v\" to \"Move\". Return \"Unknown\" for any other key.",
      starter: "function toolLabel(key) {\n  // Write your answer here.\n}",
      check: "[toolLabel(\"e\"), toolLabel(\"v\"), toolLabel(\"q\"), toolLabel(\"p\")]",
      expected: ["Eraser", "Move", "Unknown", "Pen"],
      hint: "Use one case for each key and default for anything else."
    },
    {
      id: "desk-zone",
      title: "Group service desks",
      prompt: "Use switch to assign desks \"A\" and \"B\" to \"North\", and \"C\" and \"D\" to \"South\". Return \"Reception\" for other desks.",
      starter: "function deskZone(desk) {\n  // Write your answer here.\n}",
      check: "[deskZone(\"B\"), deskZone(\"C\"), deskZone(\"F\"), deskZone(\"A\"), deskZone(\"D\")]",
      expected: ["North", "South", "Reception", "North", "South"],
      hint: "Consecutive case labels can share a single return statement."
    },
    {
      id: "numeric-level",
      title: "Read a numeric level",
      prompt: "Levels are numbers. Use switch to map 1, 2, and 3 to \"Low\", \"Medium\", and \"High\". Other values, including numeric strings, must return \"Invalid\".",
      starter: "function levelName(level) {\n  // Write your answer here.\n}",
      check: "[levelName(3), levelName(1), levelName(\"2\"), levelName(2), levelName(0)]",
      expected: ["High", "Low", "Invalid", "Medium", "Invalid"],
      hint: "Use number literals for the case values. A switch compares values strictly."
    }
  ],
  project: {
    title: "Gallery audio guide",
    brief: "Choose the right audio track from a room code.",
    steps: [
      "Write a switch inside trackFor. The information desk uses “Welcome”, rooms A and B share “Ancient Craft”, and room C uses “City Voices”.",
      "Return “No track” for any other code, including the courtyard.",
      "Select each room and verify the track. Check both rooms that share a track."
    ],
    example: "Rooms A and B both play Ancient Craft. The courtyard returns No track."
  }
};
