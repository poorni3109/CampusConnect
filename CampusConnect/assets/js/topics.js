import {getData, saveData, userKey} from "./storage.js";
import {emptyState, toast, addButton} from "./ui.js";

const aptitudeSeed = {
  "Arithmetic": ["Number System","HCF and LCM","Percentages","Profit and Loss","Simple and Compound Interest","Ratio and Proportion","Averages","Mixtures and Allegations","Time and Work","Pipes and Cisterns","Time, Speed and Distance"],
  "Reasoning": ["Number Series","Coding-Decoding","Blood Relations","Direction Sense","Seating Arrangement","Syllogisms","Puzzles","Clocks and Calendars"],
  "Verbal": ["Reading Comprehension","Sentence Correction","Para Jumbles","Vocabulary","Synonyms and Antonyms"]
};
const codingSeed = {
  "Foundations": ["Time and Space Complexity","Arrays","Strings","Hashing","Two Pointers","Sliding Window","Prefix Sum"],
  "Core Data Structures": ["Linked Lists","Stacks and Queues","Binary Search","Trees","Binary Search Trees","Heaps and Priority Queues","Tries"],
  "Advanced": ["Recursion","Backtracking","Graphs","Greedy Algorithms","Dynamic Programming","Bit Manipulation"]
};

function loadTopics(kind, email, seed) {
  const key = userKey(kind, email);
  const stored = getData(key, null);
  if (stored) return stored;
  const initial = Object.entries(seed).map(([group, topics]) => ({
    group, topics: topics.map(name => ({id: `${group}-${name}`, name, done: false, custom: false}))
  }));
  saveData(key, initial);
  return initial;
}
function renderGroups(container, groups, onToggle, onDelete) {
  container.replaceChildren();
  groups.forEach(group => {
    const panel = document.createElement("article");
    panel.className = "topic-group";
    const heading = document.createElement("h3");
    heading.textContent = group.group;
    panel.append(heading);
    group.topics.forEach(topic => {
      const label = document.createElement("label");
      label.className = `topic-check ${topic.done ? "done" : ""}`;
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = topic.done;
      checkbox.addEventListener("change", () => onToggle(group.group, topic.id, checkbox.checked));
      const name = document.createElement("span");
      name.textContent = topic.name;
      label.append(checkbox, name);
      if (topic.custom) label.append(addButton("×", "small-btn neutral", () => onDelete(group.group, topic.id)));
      panel.append(label);
    });
    container.append(panel);
  });
}
function progress(groups) {
  const all = groups.flatMap(g => g.topics);
  const done = all.filter(t => t.done).length;
  return {done, total: all.length, percent: all.length ? Math.round(done / all.length * 100) : 0};
}
export function initTopics(email, onChange) {
  let aptitude = loadTopics("aptitude", email, aptitudeSeed);
  let coding = loadTopics("codingtopics", email, codingSeed);
  const save = () => {
    saveData(userKey("aptitude", email), aptitude);
    saveData(userKey("codingtopics", email), coding);
    render();
    onChange();
  };
  function update(kind, groupName, id, done) {
    const groups = kind === "aptitude" ? aptitude : coding;
    groups.find(g => g.group === groupName)?.topics.forEach(t => { if (t.id === id) t.done = done; });
    save();
  }
  function remove(kind, groupName, id) {
    const groups = kind === "aptitude" ? aptitude : coding;
    const group = groups.find(g => g.group === groupName);
    group.topics = group.topics.filter(t => t.id !== id);
    save();
  }
  function render() {
    renderGroups(document.getElementById("aptitude-topic-groups"), aptitude,
      (g,id,done) => update("aptitude",g,id,done), (g,id) => remove("aptitude",g,id));
    renderGroups(document.getElementById("coding-topic-groups"), coding,
      (g,id,done) => update("coding",g,id,done), (g,id) => remove("coding",g,id));
    const a = progress(aptitude), c = progress(coding);
    setProgress("aptitude", a); setProgress("coding", c);
  }
  function setProgress(prefix, p) {
    document.getElementById(`${prefix}-progress-label`).textContent = `${p.done} of ${p.total} topics completed`;
    document.getElementById(`${prefix}-progress-percent`).textContent = `${p.percent}%`;
    document.getElementById(`${prefix}-progress-bar`).style.width = `${p.percent}%`;
  }
  document.getElementById("aptitude-custom-form").addEventListener("submit", e => {
    e.preventDefault();
    const input = document.getElementById("custom-aptitude-topic");
    const name = input.value.trim();
    if (!name) return;
    aptitude[0].topics.push({id: `custom-${Date.now()}`, name, done: false, custom: true});
    input.value = ""; save(); toast("Aptitude topic added.");
  });
  render();
  return {
    getAptitudeProgress: () => progress(aptitude),
    getCodingProgress: () => progress(coding)
  };
}
