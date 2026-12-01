export default {
  title: "Browser Object Model",
  lessons: "102–110",
  exercises: [
    {
      id: "viewport",
      title: "Read the viewport",
      prompt: "Complete viewportSize so it reads the current window's innerWidth and innerHeight and returns them as an array in that order.",
      starter: "function viewportSize() {\n  // Read the viewport dimensions.\n}\n",
      check: "(() => { const size = viewportSize(); return Array.isArray(size) && size.length === 2 && size[0] === window.innerWidth && size[1] === window.innerHeight; })()",
      expected: true,
      hint: "Read both properties from window each time the function runs."
    },
    {
      id: "queue-notice",
      title: "Schedule a notice",
      prompt: "Complete queueNotice so it uses setTimeout to call show with 'Ready' after the given delay in milliseconds.",
      starter: "function queueNotice(show, delay) {\n  // Schedule the notice.\n}\n",
      check: "await (async () => { const notices = []; queueNotice(text => notices.push(text), 10); const immediateCount = notices.length; await new Promise(resolve => setTimeout(resolve, 50)); return [immediateCount, notices]; })()",
      expected: [0, ["Ready"]],
      hint: "Pass a function to setTimeout so the call to show happens later."
    },
    {
      id: "cancel-notice",
      title: "Cancel a reminder",
      prompt: "Complete cancelReminder so a pending timeout will never call its callback. You receive the timer ID returned by setTimeout.",
      starter: "function cancelReminder(timerId) {\n  // Cancel this timeout.\n}\n",
      check: "await (async () => { let fired = false; const timerId = setTimeout(() => { fired = true; }, 10); cancelReminder(timerId); await new Promise(resolve => setTimeout(resolve, 50)); return fired; })()",
      expected: false,
      hint: "Look for the browser method paired with setTimeout."
    }
  ],
  project: {
    title: "Focus reminder",
    brief: "Build a short timer that lets you start or cancel a focus reminder.",
    steps: [
      "Read the number of seconds from #delay when #start is clicked. Use a timeout and keep its ID.",
      "Show Waiting in #status while the timer runs and Time for a break when it finishes.",
      "Cancel any pending timer before starting another, and let #cancel clear it and show Cancelled."
    ],
    example: "Start a one-second timer to see Time for a break. Start another and cancel it immediately; Cancelled should remain visible."
  }
};
