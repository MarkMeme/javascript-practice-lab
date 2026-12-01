export default {
  title: "Arrays and Methods",
  lessons: "40–47",
  exercises: [
    {
      id: "change-queue",
      title: "Update the request queue",
      prompt: "Remove the first request, then add \"Atlas\" at the end. Keep the remaining requests in their original order.",
      starter: "const queue = [\"Map\", \"Lamp\", \"Book\"];\n// Update queue here.",
      check: "queue",
      expected: ["Lamp", "Book", "Atlas"],
      hint: "shift removes the first item and push adds an item to the end."
    },
    {
      id: "copy-window",
      title: "Copy the middle stops",
      prompt: "Copy the second and third stops to a new array named middle. Preserve the original route.",
      starter: "const route = [\"Port\", \"Market\", \"Hill\", \"Lake\"];\n// Declare middle here.",
      check: "[middle, route]",
      expected: [
        ["Market", "Hill"],
        ["Port", "Market", "Hill", "Lake"]
      ],
      hint: "slice copies a range. Its end index is excluded."
    },
    {
      id: "catalog-line",
      title: "Print an alphabetized catalog",
      prompt: "Sort the supplied titles alphabetically and store them as one string named catalog with \" / \" between titles.",
      starter: "const titles = [\"Reed\", \"Ash\", \"Oak\"];\n// Declare catalog here.",
      check: "catalog",
      expected: "Ash / Oak / Reed",
      hint: "After sorting the array, join the elements with your separator."
    }
  ],
  project: {
    title: "Radio queue",
    brief: "Edit the running order for a radio show and display its next three tracks.",
    steps: [
      "Remove the track that just ended from the front of the playlist and add the requested track at the end.",
      "Display the full updated lineup joined with “ / ” between track names.",
      "Copy the first three upcoming titles and show them in the preview. Keep the updated lineup intact."
    ],
    example: "After Dawn ends and Ember is added, the queue is Moss / Cloud / River / Ember. The preview ends at River."
  }
};
