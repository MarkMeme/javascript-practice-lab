# Exhibit preview

Load a small exhibit catalog with fetch and show the selected exhibit. This project follows lessons 179–188 on promises.

## Build it

1. Read the selected data source and fetch its URL using async/await. Display loading feedback while the request is pending.
2. Check response.ok, parse the JSON, and show the exhibit title and room on success.
3. Show an error for the missing-file option. Re-enable the button in finally so the learner can retry.

## Check your work

The catalog source should display Paper Boats · Room 2. The missing-file source should show an error, and switching back should recover.

Run the project through a local HTTP server. Use the missing-file option to test recovery with no code changes.
