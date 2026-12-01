const prefix = "scriptwork:completed:v1:";
const sessionMarks = new Set();

export function isComplete(key) {
  if (sessionMarks.has(key)) return true;
  try { return localStorage.getItem(prefix + key) === "1"; }
  catch { return false; }
}

export function markComplete(key) {
  sessionMarks.add(key);
  try { localStorage.setItem(prefix + key, "1"); return true; }
  catch { return false; }
}
