export default {
  "title": "Promises",
  "lessons": "179–188",
  "exercises": [
    {
      "id": "unpack-promise",
      "title": "Read an async result",
      "prompt": "The supplied loadCard resolves to an object. Write async function cardTitle() to return its title.",
      "starter": "const loadCard = async () => ({ title: 'Field notes' });\nasync function cardTitle() {\n  // Read the result before accessing its title.\n}",
      "check": "await cardTitle()",
      "expected": "Field notes",
      "hint": "Await loadCard() before reading the title property."
    },
    {
      "id": "deliver-together",
      "title": "Combine two deliveries",
      "prompt": "Write bothNames() to call both supplied loaders and use Promise.all to return an array containing the east name followed by the west name.",
      "starter": "const loadEast = async () => 'East Dock';\nconst loadWest = async () => 'West Dock';\nasync function bothNames() {\n  // Collect both responses in order.\n}",
      "check": "await bothNames()",
      "expected": [
        "East Dock",
        "West Dock"
      ],
      "hint": "Promise.all accepts an array of promises and preserves input order."
    },
    {
      "id": "handle-delay",
      "title": "Recover from a rejection",
      "prompt": "Write async function arrival(ok). Call readArrival(ok). Return its result on success and the string Unavailable if it rejects.",
      "starter": "async function readArrival(ok) {\n  if (!ok) throw new Error('Offline');\n  return '09:30';\n}\nasync function arrival(ok) {\n  // Handle both outcomes.\n}",
      "check": "[await arrival(true), await arrival(false)]",
      "expected": [
        "09:30",
        "Unavailable"
      ],
      "hint": "Await the call inside try so catch can handle the rejection."
    }
  ],
  "project": {
    "title": "Exhibit preview",
    "brief": "Load a small exhibit catalog with fetch and show the selected exhibit.",
    "steps": [
      "Read the selected data source and fetch its URL using async/await. Display loading feedback while the request is pending.",
      "Check response.ok, parse the JSON, and show the exhibit title and room on success.",
      "Show an error for the missing-file option. Re-enable the button in finally so the learner can retry."
    ],
    "example": "The catalog source should display Paper Boats · Room 2. The missing-file source should show an error, and switching back should recover."
  }
};
