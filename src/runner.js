// This function also runs inside a worker. Keep its dependencies local.
async function evaluateExercise({ code, check }) {
  const output = [];
  const format = value => typeof value === "string" ? value : JSON.stringify(value) ?? String(value);
  const log = (...values) => output.push(values.map(format).join(" "));
  const console = { log, info: log, warn: log, error: log, debug: log, table: log };

  function createStorage() {
    const values = new Map();
    return {
      get length() { return values.size; },
      key: index => [...values.keys()][index] ?? null,
      getItem: key => values.get(String(key)) ?? null,
      setItem: (key, value) => values.set(String(key), String(value)),
      removeItem: key => values.delete(String(key)),
      clear: () => values.clear()
    };
  }

  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const program = new AsyncFunction("console", "output", "localStorage", "sessionStorage",
      '"use strict";\n' + code + '\n;return await (' + check + ');');
    const actual = await program(console, output, createStorage(), createStorage());
    return { actual, output };
  } catch (error) {
    return { error: error.name + ": " + error.message, output };
  }
}

// An opaque-origin iframe keeps practice code apart from the site's stored progress.
// Pure JavaScript exercises run in a worker so a long loop can be stopped.
function startSandbox(evaluate) {
  window.addEventListener("message", async event => {
    if (event.source !== parent || event.data?.kind !== "run") return;
    const run = event.data;
    const send = result => parent.postMessage({ kind: "result", result }, "*");
    try {
      if (run.needsDocument) {
        document.body.innerHTML = run.fixture || "";
        send(await evaluate(run));
      } else {
        const source = "onmessage = async event => postMessage(await (" + evaluate + ")(event.data));";
        const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
        const worker = new Worker(url);
        worker.onmessage = event => {
          send(event.data);
          worker.terminate();
          URL.revokeObjectURL(url);
        };
        worker.onerror = event => send({ error: event.message });
        worker.postMessage(run);
      }
    } catch (error) {
      send({ error: error.message });
    }
  }, { once: true });
  parent.postMessage({ kind: "ready" }, "*");
}

export function runExercise(code, exercise, needsDocument) {
  return new Promise(resolve => {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.setAttribute("sandbox", "allow-scripts");
    const policy = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; form-action 'none';";
    frame.srcdoc = '<meta http-equiv="Content-Security-Policy" content="' + policy + '"><body><script>('
      + startSandbox + ')(' + evaluateExercise + ');</script>';
    const timeout = setTimeout(() => finish({ error: "The exercise timed out. Check loops and pending promises." }), 4000);

    function finish(result) {
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      frame.remove();
      resolve(result);
    }
    function receive(event) {
      if (event.source !== frame.contentWindow) return;
      if (event.data?.kind === "ready") {
        frame.contentWindow.postMessage({ kind: "run", code, check: exercise.check,
          fixture: exercise.fixture, needsDocument: needsDocument || Boolean(exercise.fixture) }, "*");
      } else if (event.data?.kind === "result") {
        finish(event.data.result);
      }
    }
    window.addEventListener("message", receive);
    document.body.append(frame);
  });
}

// Object property order does not change an answer. Array order does.
export function matches(actual, expected) {
  if (actual === expected) return true;
  if (!actual || !expected || typeof actual !== "object" || typeof expected !== "object") return false;
  if (Array.isArray(actual) !== Array.isArray(expected)) return false;
  const keys = Object.keys(expected);
  return keys.length === Object.keys(actual).length
    && keys.every(key => Object.hasOwn(actual, key) && matches(actual[key], expected[key]));
}
