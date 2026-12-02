import {getData,saveData,userKey} from "./storage.js";
import {emptyState,toast,addButton} from "./ui.js";
export function initCoding(email,onChange){
  const key=userKey("problems",email);let problems=getData(key);
  document.getElementById("problem-form").addEventListener("submit",e=>{
    e.preventDefault();
    problems.unshift({id:Date.now(),name:document.getElementById("problem-name").value.trim(),topic:document.getElementById("problem-topic").value,difficulty:document.getElementById("problem-difficulty").value,platform:document.getElementById("problem-platform").value,date:new Date().toISOString().slice(0,10)});
    saveData(key,problems);e.target.reset();render();onChange();toast("Problem logged.");
  });
  function render(){
    const box=document.getElementById("problems-list");box.replaceChildren();
    document.getElementById("problem-count").textContent=`${problems.length} problems recorded`;
    if(!problems.length){box.append(emptyState("No problems recorded yet. Log a problem after you solve it."));return;}
    problems.forEach(p=>{
      const card=document.createElement("article");card.className="data-card";
      const h=document.createElement("h3");h.textContent=p.name;
      const d=document.createElement("p");d.textContent=`${p.topic} · ${p.difficulty} · ${p.platform}`;
      const date=document.createElement("p");date.textContent=`Solved on ${p.date}`;
      card.append(h,d,date,addButton("Remove","small-btn danger",()=>{problems=problems.filter(x=>x.id!==p.id);saveData(key,problems);render();onChange();}));
      box.append(card);
    });
  }
  render();
  return {getProblems:()=>problems};
}
