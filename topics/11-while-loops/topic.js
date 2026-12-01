export default {
  title: "While loops",
  lessons: "54–56",
  exercises: [
    {
      id: "fuel-stops",
      title: "Count full deliveries",
      prompt: "A van uses 3 units of fuel per delivery. Use a while loop to count how many deliveries it can make and leave the remaining fuel in fuel.",
      starter: "let fuel = 14;\nlet deliveries = 0;\n\n// Keep delivering while at least 3 units remain.\n",
      check: "[deliveries, fuel]",
      expected: [4, 2],
      hint: "Subtract 3 from fuel and increase deliveries during every visit to the loop."
    },
    {
      id: "until-stop",
      title: "Read to the stop sign",
      prompt: "Copy readings into accepted until you reach 'STOP' or run out of readings. Exclude the stop sign and anything after it.",
      starter: "const readings = [4, 9, 0, 'STOP', 12];\nconst accepted = [];\nlet index = 0;\n\n// Read one entry at a time using a while loop.\n",
      check: "accepted",
      expected: [4, 9, 0],
      hint: "A reading of zero is valid. Check the current value against the exact string 'STOP'."
    },
    {
      id: "first-round",
      title: "Run the first round",
      prompt: "Use do...while to record the first round even when roundLimit is zero. Start at round 1 and record increasing round numbers up to the limit.",
      starter: "const roundLimit = 0;\nconst roundsPlayed = [];\nlet round = 1;\n\n// Record at least one round.\n",
      check: "roundsPlayed",
      expected: [1],
      hint: "The do block runs once before JavaScript checks the condition."
    }
  ],
  project: {
    title: "Trail supply planner",
    brief: "Simulate a hiker spending supplies one checkpoint at a time.",
    steps: [
      "Read the starting supply total and the checkpoint costs in script.js.",
      "Use a while loop to visit checkpoints in order. Stop as soon as the next cost is more than the remaining supplies.",
      "Print the number of checkpoints reached and supplies left. Try starting with zero supplies."
    ],
    example: "Starting with 12 supplies and costs of 3, 4, 6, and 2 reaches 2 checkpoints and leaves 5 supplies."
  }
};
