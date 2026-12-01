# Neighborhood bookmobile

Request a local JSON timetable and list the bookmobile stops on screen. This project follows lessons 169–178 on ajax and json.

## Build it

1. On button click, send an XMLHttpRequest GET for ./stops.json and display a loading message.
2. On a successful HTTP response, parse the returned text and render every stop's place and time.
3. Handle a missing file or a network error with a short visible message. Reloading the list should replace the old entries.

## Check your work

The first listed stop should be Library Square at 09:00. Clicking again should still show three stops.

Serve the project over HTTP. In browser developer tools, inspect the stops.json request in the Network tab. Temporarily change timetableUrl to a missing filename to test the failure case, then restore it.
