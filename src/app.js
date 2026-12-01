import { groups, topics } from "./catalog.js";
import { isComplete, markComplete } from "./progress.js";
import { matches, runExercise } from "./runner.js";

const main = document.querySelector("main");
let filter = "All topics";

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function link(topic, item = topic.exercises[0].id) {
  return "#/topic/" + topic.slug + "/" + item;
}
function done(topic, exercise) {
  return isComplete(topic.slug + "/" + exercise.id);
}
function completedCount(topic) {
  return topic.exercises.filter(exercise => done(topic, exercise)).length;
}
function topicCard(topic) {
  const { group, symbol, lessons, title, exercises } = topic;
  const count = completedCount(topic);
  return `<a class="card" href="${link(topic)}" style="--tint:${group.tint};--symbol:${group.ink}">
    <div class="card-meta"><span class="symbol" aria-hidden="true">${escapeHtml(symbol)}</span>
      <span class="lesson">Lessons ${escapeHtml(lessons)}</span></div>
    <h3>${escapeHtml(title)}</h3><div class="card-bottom"><span>${exercises.length} exercises · 1 project</span>
      <span aria-label="${count} completed">${count ? "✓ " + count + "/" + exercises.length : ""}</span></div></a>`;
}
function showLibrary() {
  document.title = "Topic library · Scriptwork";
  const completed = topics.reduce((sum, topic) => sum + completedCount(topic), 0);
  const total = topics.reduce((sum, topic) => sum + topic.exercises.length, 0);
  const next = topics.find(topic => completedCount(topic) < topic.exercises.length) || topics[0];
  const exercise = next.exercises.find(item => !done(next, item)) || next.exercises[0];
  main.innerHTML = `<section class="hero"><div class="wrap hero-inner"><div class="hero-copy">
    <p class="eyebrow">Elzero JavaScript Bootcamp</p><h1>JavaScript<br>practice lab</h1>
    <p class="description">Practice each topic in your browser, then build a mini-project in your own files.</p>
    <a class="button primary" href="${link(next, exercise.id)}">${completed === total ? "Practice again" : completed ? "Continue practicing" : "Start practicing"}</a>
    </div><div class="art" aria-hidden="true"><span class="art-code">{ }</span><span class="tile">JS</span><span class="art-code">[ ]</span></div></div></section>
    <section class="wrap library" aria-labelledby="library-title"><div class="section-heading">
      <div><h2 id="library-title">Topic library</h2><span class="small-label">25 topics · 188 lessons</span></div>
      <label class="progress-info">${completed} of ${total} exercises complete<progress max="${total}" value="${completed}"></progress></label></div>
    <div class="filters" aria-label="Filter topics">${["All topics", ...groups.map(group => group.name)].map(name =>
      `<button class="filter" aria-pressed="${filter === name}">${escapeHtml(name)}</button>`).join("")}</div>
    <div class="cards"></div></section>`;
  const refreshCards = () => {
    main.querySelector(".cards").innerHTML = topics.filter(topic => filter === "All topics" || topic.group.name === filter).map(topicCard).join("");
  };
  main.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    filter = button.textContent;
    main.querySelectorAll(".filter").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    refreshCards();
  }));
  refreshCards();
}
function sidebar(topic, selected) {
  const entries = topic.exercises.map((exercise, index) => {
    const complete = done(topic, exercise);
    return `<a href="${link(topic, exercise.id)}" ${selected === exercise.id ? 'aria-current="page"' : ""}>
      <span class="marker" aria-label="${complete ? "Completed" : "Exercise " + (index + 1)}">${complete ? "✓" : String(index + 1).padStart(2, "0")}</span>
      ${escapeHtml(exercise.title)}</a>`;
  });
  return `<h2>This topic</h2><nav class="side-list" aria-label="Topic activities">${entries.join("")}
    <a class="project-link" href="${link(topic, "project")}" ${selected === "project" ? 'aria-current="page"' : ""}>Mini-project</a></nav>`;
}
function showProject(topic, panel) {
  const { project, slug } = topic;
  const path = "topics/" + slug + "/project/";
  panel.innerHTML = `<p class="small-label">Mini-project</p><h2>${escapeHtml(project.title)}</h2>
    <p>${escapeHtml(project.brief)}</p><ol class="project-steps">${project.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    <div class="example"><strong>Example</strong><p>${escapeHtml(project.example)}</p></div>
    <p class="path">Write your JavaScript in <code>${path}script.js</code>.</p>
    <div class="actions"><a class="button primary" href="./${path}index.html" target="_blank" rel="noopener">Open project preview</a>
    <a class="button secondary" href="./${path}README.md" target="_blank" rel="noopener">Read project instructions</a></div>`;
}
function display(value) {
  return typeof value === "string" ? value : JSON.stringify(value, null, 2) ?? String(value);
}
function feedback(box, passed, result, expected, saved) {
  box.dataset.state = passed ? "pass" : "fail";
  const heading = document.createElement("strong");
  heading.textContent = passed ? "Exercise complete" : result.error ? "Check your code" : "Try again";
  box.replaceChildren(heading);
  const detail = document.createElement("pre");
  if (result.error) detail.textContent = result.error;
  else if (!passed) detail.textContent = "Expected: " + display(expected) + "\nYour result: " + display(result.actual);
  else detail.textContent = saved ? "Your completion mark is saved." : "Completed for this session. Browser storage is unavailable.";
  box.append(detail);
  if (result.output?.length) {
    const logs = document.createElement("pre");
    logs.textContent = "Console\n" + result.output.join("\n");
    box.append(logs);
  }
}
function showExercise(topic, exercise, panel) {
  const index = topic.exercises.indexOf(exercise);
  const next = topic.exercises[index + 1];
  panel.innerHTML = `<p class="small-label">Exercise ${index + 1} of ${topic.exercises.length}</p>
    <h2>${escapeHtml(exercise.title)}</h2><p class="prompt">${escapeHtml(exercise.prompt)}</p>
    ${exercise.fixture ? `<details class="fixture"><summary>Exercise HTML</summary><pre>${escapeHtml(exercise.fixture)}</pre></details>` : ""}
    <div class="editor"><label class="editor-bar" for="code">practice.js</label>
      <textarea id="code" aria-label="JavaScript solution" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div>
    <div class="actions"><button class="button primary" id="run">Run &amp; check</button>
      <button class="button secondary" id="hint-toggle" aria-expanded="false" aria-controls="hint">Show hint</button></div>
    <div class="hint" id="hint" hidden>${escapeHtml(exercise.hint)}</div>
    <div class="feedback" role="status" aria-live="polite"></div>
    <p id="next" hidden><a class="back" href="${link(topic, next?.id || "project")}">${next ? "Next exercise" : "Open the mini-project"}</a></p>`;
  const editor = panel.querySelector("textarea");
  editor.value = exercise.starter;
  const hintToggle = panel.querySelector("#hint-toggle");
  const hint = panel.querySelector("#hint");
  hintToggle.onclick = () => {
    hint.hidden = !hint.hidden;
    hintToggle.setAttribute("aria-expanded", String(!hint.hidden));
    hintToggle.textContent = hint.hidden ? "Show hint" : "Hide hint";
  };
  const run = panel.querySelector("#run");
  run.onclick = async () => {
    run.disabled = true;
    const box = panel.querySelector(".feedback");
    box.textContent = "Running…";
    const result = await runExercise(editor.value, exercise, topic.number === 16 || topic.number === 17);
    if (!run.isConnected) return;
    const passed = !result.error && matches(result.actual, exercise.expected);
    const saved = passed && markComplete(topic.slug + "/" + exercise.id);
    feedback(box, passed, result, exercise.expected, saved);
    if (passed) {
      main.querySelector("aside").innerHTML = sidebar(topic, exercise.id);
      panel.querySelector("#next").hidden = false;
    }
    run.disabled = false;
  };
  editor.onkeydown = event => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      run.click();
    }
  };
}
function render() {
  const [, section, slug, selected] = location.hash.slice(1).split("/");
  const topic = section === "topic" && topics.find(item => item.slug === slug);
  if (!topic) { showLibrary(); return; }
  const exercise = topic.exercises.find(item => item.id === selected) || topic.exercises[0];
  const item = selected === "project" ? selected : exercise.id;
  document.title = topic.title + " · Scriptwork";
  main.innerHTML = `<div class="wrap workspace"><a class="back" href="#/">All topics</a>
    <p class="lesson">Lessons ${escapeHtml(topic.lessons)} · ${escapeHtml(topic.group.name)}</p><h1>${escapeHtml(topic.title)}</h1>
    <div class="work-layout"><aside class="panel">${sidebar(topic, item)}</aside><section class="panel" id="activity"></section></div></div>`;
  const panel = main.querySelector("#activity");
  if (item === "project") showProject(topic, panel);
  else showExercise(topic, exercise, panel);
}
window.addEventListener("hashchange", () => { render(); main.focus({ preventScroll: true }); window.scrollTo(0, 0); });
window.addEventListener("storage", () => {
  if (!location.hash.startsWith("#/topic/")) showLibrary();
});
render();
