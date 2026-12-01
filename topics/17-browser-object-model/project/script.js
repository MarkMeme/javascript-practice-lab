const delayInput = document.querySelector('#delay');
const statusLine = document.querySelector('#status');
const startButton = document.querySelector('#start');
const cancelButton = document.querySelector('#cancel');
let timerId;

// Keep track of one pending timeout and update the status as it changes.
