# Independent scorekeepers

Give two players separate scorekeepers using a private total inside each function call. This project follows lessons 64–70 on function scope.

## Your task

Open `index.html` in your browser and edit `script.js` in the same folder.

1. Complete createScorekeeper(start) so each call owns a local total initialized from start.
2. Return a function that adds points to its own total and returns the new score.
3. Create two scorekeepers. Alternate updates and print the scores to demonstrate that they stay independent.

## Check your work

Starting Ana at 10 and Omar at 0, adding 2 to Ana, 4 to Omar, and 1 to Ana returns 12, 4, and 13.
