# Tool library

Model a lending shelf with an object that can lend and receive tools. This project follows lessons 79–85 on objects.

## Your task

Open `index.html` in your browser and edit `script.js` in the same folder.

1. Add borrow() to the shelf object. Decrease available by one if possible and return true when the loan succeeds.
2. Add giveBack() to increase available by one and return the new quantity.
3. Print the results of three loan attempts followed by one return. Inspect the shelf's final available count.

## Check your work

A shelf starting with two tools returns true, true, false for three borrow calls. One giveBack then returns 1.
