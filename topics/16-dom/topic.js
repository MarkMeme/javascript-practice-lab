export default {
  title: "Document Object Model",
  lessons: "86–101",
  exercises: [
    {
      id: "status-text",
      title: "Update a status line",
      prompt: "The page contains a paragraph with id status. Change its text to 'Packing complete' using the DOM.",
      starter: "// Find #status and update its text.\n",
      check: "document.getElementById('status').textContent",
      expected: "Packing complete",
      hint: "Find the element with getElementById, then set its textContent.",
      fixture: "<p id=\"status\">Packing</p>"
    },
    {
      id: "append-stop",
      title: "Add a route stop",
      prompt: "The page contains a list with id route and one existing stop, Depot. Create an li for Riverside and append it after Depot.",
      starter: "// Create a list item and add it to #route.\n",
      check: "Array.from(document.querySelectorAll('#route > li'), item => item.textContent)",
      expected: ["Depot", "Riverside"],
      hint: "Create the element, set its text, then append it to the list.",
      fixture: "<ol id=\"route\"><li>Depot</li></ol>"
    },
    {
      id: "count-clicks",
      title: "Count button presses",
      prompt: "The #add button sits beside a #count span starting at 0. Register a click handler that increases the displayed count by one on every click.",
      starter: "// Listen for clicks on #add.\n",
      check: "(() => { const button = document.querySelector('#add'); const count = document.querySelector('#count'); const before = count.textContent; button.click(); const first = count.textContent; button.click(); return [before, first, count.textContent]; })()",
      expected: ["0", "1", "2"],
      hint: "Read the current count inside the handler and convert it to a number before adding 1.",
      fixture: "<button id=\"add\">Add</button><span id=\"count\">0</span>"
    }
  ],
  project: {
    title: "Packing list",
    brief: "Build a packing list that accepts an item from a form and adds it to the page.",
    steps: [
      "Listen for submit on #packing-form and prevent the default page reload.",
      "Trim the value of #item. Ignore empty input, create an li for each valid item, and append it to #items.",
      "Clear and refocus the input after a successful addition. Try a blank entry and two real items."
    ],
    example: "Entering Map and then Water produces two list items in that order. A blank entry leaves the list unchanged."
  }
};
