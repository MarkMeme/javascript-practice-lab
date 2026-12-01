# Scriptwork · JavaScript practice lab

Practice all 25 topic groups from [Elzero’s JavaScript Bootcamp](https://elzero.org/courses/javascript-bootcamp). The library follows the [188-lesson playlist](https://www.youtube.com/playlist?list=PLDoPjvoNmBAx3kiplQR_oeDqLDBUDYwVv) in order, with 75 original browser exercises and 25 mini-projects. This is an independent practice companion.

## Run locally

Install Node.js 18 or newer. Clone this repository, open a terminal in its root, and run:

```sh
node scripts/serve.js
```

Open [localhost:4173](http://127.0.0.1:4173/). There are no dependencies to install. The site uses ES modules, so serve it over HTTP. The same server also serves the mini-projects and their local JSON fixtures.

## Practice a topic

1. Pick a topic after watching its lesson group. Each exercise has a prompt, editable starter code, and a **Run & check** button. Ctrl+Enter or Command+Enter also runs your answer.
2. Read the feedback or use **Show hint**. The site remembers completed exercises in this browser. Reopening an exercise restores its original starter code. Clearing site data removes completion marks.
3. Choose **Mini-project** for the task and example. Open the indicated project folder in your editor, edit its JavaScript, and refresh the project preview. Each project includes HTML, CSS, and its own instructions. Commit your solutions when you want to keep them.

## Source layout

| Path | Purpose |
| --- | --- |
| `index.html`, `assets/`, `styles/` | Page shell, visual assets, and shared styles |
| `src/app.js` | Topic library, navigation, editor, and feedback |
| `src/runner.js` | Isolated execution and answer comparison |
| `src/progress.js` | Browser-local completion marks |
| `src/catalog.js`, `src/topics.js` | Topic groups and curriculum order |
| `topics/NN-topic/topic.js` | English prompts, starters, checks, hints, and project description |
| `topics/NN-topic/project/` | Mini-project page, learner JavaScript, instructions, and any local data |
| `scripts/serve.js` | Local static server |

To edit an exercise, change its entry in the matching topic file. Keep its ID stable so saved completion marks still apply. For a DOM exercise, its `fixture` contains the HTML supplied to the learner’s code. Browser storage exercises have fresh in-memory storage on every run.
