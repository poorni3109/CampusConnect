import {renderAnalytics} from "./analytics.js";
export function renderDashboard({user,opportunities,applications,problems,aptitudeProgress,codingProgress}){
  document.getElementById("welcome-name").textContent=user.name.split(" ")[0];
  document.getElementById("topbar-name").textContent=user.name;
  document.getElementById("user-avatar").textContent=user.name.charAt(0).toUpperCase();
  document.getElementById("stat-applications").textContent=applications.length;
  document.getElementById("stat-interviews").textContent=applications.filter(a=>a.status==="Interview").length;
  document.getElementById("stat-problems").textContent=problems.length;
  const total=aptitudeProgress.total+codingProgress.total,done=aptitudeProgress.done+codingProgress.done;
  document.getElementById("stat-topics").textContent=total?`${Math.round(done/total*100)}%`:"0%";
  const deadlines=opportunities.filter(j=>j.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,4);
  const dl=document.getElementById("dashboard-deadlines");dl.replaceChildren();
  if(!deadlines.length){const p=document.createElement("p");p.className="empty-state";p.textContent="No upcoming deadlines saved.";dl.append(p);}
  deadlines.forEach(j=>{const row=document.createElement("div");row.className="compact-item";const left=document.createElement("div");const s=document.createElement("strong");s.textContent=j.company;const sm=document.createElement("small");sm.textContent=j.role;left.append(s,sm);const date=document.createElement("span");date.className="compact-date";date.textContent=j.deadline;row.append(left,date);dl.append(row);});
  const recent=document.getElementById("recent-activity");recent.replaceChildren();
  const events=[...applications.map(a=>({title:`Application: ${a.role}`,sub:a.company,date:a.date})),...problems.map(p=>({title:`Solved: ${p.name}`,sub:`${p.topic} · ${p.difficulty}`,date:p.date}))].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  if(!events.length){const p=document.createElement("p");p.className="empty-state";p.textContent="Your activity will appear here.";recent.append(p);}
  events.forEach(e=>{const row=document.createElement("div");row.className="compact-item";const l=document.createElement("div");const s=document.createElement("strong");s.textContent=e.title;const sm=document.createElement("small");sm.textContent=e.sub;l.append(s,sm);const d=document.createElement("span");d.className="compact-date";d.textContent=e.date;row.append(l,d);recent.append(row);});
  renderAnalytics({applications,problems,aptitudeProgress,codingProgress});
}
