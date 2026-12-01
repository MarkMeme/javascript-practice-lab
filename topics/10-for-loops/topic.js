export default {
  title: "For loops",
  lessons: "48–53",
  exercises: [
    {
      id: "locker-numbers",
      title: "Number the lockers",
      prompt: "Use a for loop to fill lockers with the numbers from 1 through lockerCount. Keep the numbers in ascending order.",
      starter: "const lockerCount = 5;\nconst lockers = [];\n\n// Add each locker number.\n",
      check: "lockers",
      expected: [1, 2, 3, 4, 5],
      hint: "Start the counter at 1 and include the last locker."
    },
    {
      id: "skip-closed",
      title: "Skip closed sessions",
      prompt: "Use a loop to copy every session except the string 'closed' into openSessions. Preserve the original order.",
      starter: "const sessions = ['Maps', 'closed', 'Robots', 'closed', 'Sound'];\nconst openSessions = [];\n\n// Collect the available sessions.\n",
      check: "openSessions",
      expected: ["Maps", "Robots", "Sound"],
      hint: "Use continue when the current entry is 'closed'."
    },
    {
      id: "seating-grid",
      title: "Label a seating grid",
      prompt: "Use nested loops to fill seatLabels in row order. Each label combines a row letter and a seat number, starting at 1.",
      starter: "const rows = ['A', 'B'];\nconst seatsPerRow = 3;\nconst seatLabels = [];\n\n// Visit each seat in each row.\n",
      check: "seatLabels",
      expected: ["A1", "A2", "A3", "B1", "B2", "B3"],
      hint: "Let the outer loop choose a row and the inner loop count the seats."
    }
  ],
  project: {
    title: "Rehearsal timetable",
    brief: "Build a list of rehearsal slots from two short lists, with one slot per stage and time.",
    steps: [
      "Open script.js and find the stages and times arrays.",
      "Use a nested for loop to build an array of slot labels. Put each stage’s times together.",
      "Print each label on its own line in the browser console. Add another time to test your loop."
    ],
    example: "With stages North and Loft and times 10:00 and 14:00, the first two lines are North / 10:00 and North / 14:00."
  }
};
