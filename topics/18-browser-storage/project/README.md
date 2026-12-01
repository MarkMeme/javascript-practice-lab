# Reader preferences

Remember a preferred reading size across reloads and let the reader reset it. This project follows lessons 111–114 on browser storage.

## Your task

Open `index.html` in your browser and edit `script.js` in the same folder.

1. When #size changes, store its numeric value under practice-reader-size in localStorage and apply it as a pixel font size to #sample.
2. When the page opens, restore the saved value in the select and preview; default to 18 when the key is missing.
3. Wire #reset to remove only this preference and restore the default.

## Check your work

Choose 24 px and reload the page. The sample should still use 24 px. Reset returns it to 18 px.
