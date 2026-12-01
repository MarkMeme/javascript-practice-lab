export default {
  title: "Browser storage",
  lessons: "111–114",
  exercises: [
    {
      id: "save-layout",
      title: "Save a layout",
      prompt: "Complete saveLayout so it writes the supplied layout string to localStorage under the key 'desk-layout'. Repeated calls should replace the previous value.",
      starter: "function saveLayout(layout) {\n  // Store the layout.\n}\n",
      check: "(() => { saveLayout('compact'); const first = localStorage.getItem('desk-layout'); saveLayout('wide'); return [first, localStorage.getItem('desk-layout')]; })()",
      expected: ["compact", "wide"],
      hint: "Use setItem with the same key on every call."
    },
    {
      id: "get-draft",
      title: "Read the current draft",
      prompt: "Complete currentDraft so it returns the 'draft-title' string from sessionStorage, or 'Untitled' when the key is missing. Preserve an intentionally empty title.",
      starter: "function currentDraft() {\n  // Read the draft or provide the default.\n}\n",
      check: "(() => { sessionStorage.removeItem('draft-title'); const missing = currentDraft(); sessionStorage.setItem('draft-title', 'Plan'); const named = currentDraft(); sessionStorage.setItem('draft-title', ''); return [missing, named, currentDraft()]; })()",
      expected: ["Untitled", "Plan", ""],
      hint: "A missing key gives null. Check for that value explicitly."
    },
    {
      id: "forget-choice",
      title: "Remove one preference",
      prompt: "Complete forgetChoice so it removes 'desk-layout' from localStorage. Other preferences, including 'desk-font', must remain.",
      starter: "function forgetChoice() {\n  // Remove only the saved layout.\n}\n",
      check: "(() => { localStorage.setItem('desk-layout', 'wide'); localStorage.setItem('desk-font', 'large'); forgetChoice(); return [localStorage.getItem('desk-layout'), localStorage.getItem('desk-font')]; })()",
      expected: [null, "large"],
      hint: "Use removeItem and pass the name of the single key to remove."
    }
  ],
  project: {
    title: "Reader preferences",
    brief: "Remember a preferred reading size across reloads and let the reader reset it.",
    steps: [
      "When #size changes, store its numeric value under practice-reader-size in localStorage and apply it as a pixel font size to #sample.",
      "When the page opens, restore the saved value in the select and preview; default to 18 when the key is missing.",
      "Wire #reset to remove only this preference and restore the default."
    ],
    example: "Choose 24 px and reload the page. The sample should still use 24 px. Reset returns it to 18 px."
  }
};
