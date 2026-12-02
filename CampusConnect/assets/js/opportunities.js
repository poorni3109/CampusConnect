import {getData, saveData, userKey} from "./storage.js";
import {emptyState, toast, addButton} from "./ui.js";

export function initOpportunities(email, onChange) {
  const jobsKey = userKey("jobs", email), appsKey = userKey("applications", email);
  let jobs = getData(jobsKey), applications = getData(appsKey);
  const save = () => { saveData(jobsKey,jobs); saveData(appsKey,applications); onChange(); };
  const form = document.getElementById("job-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    jobs.unshift({
      id: Date.now(), company: document.getElementById("job-company").value.trim(),
      role: document.getElementById("job-role").value.trim(),
      location: document.getElementById("job-location").value.trim(),
      deadline: document.getElementById("job-deadline").value,
      link: document.getElementById("job-link").value.trim()
    });
    form.reset(); save(); renderJobs(); toast("Opportunity saved.");
  });
  document.getElementById("job-search").addEventListener("input", renderJobs);
  document.getElementById("application-search").addEventListener("input", renderApplications);
  document.getElementById("application-filter").addEventListener("change", renderApplications);

  function renderJobs() {
    const container = document.getElementById("jobs-list"); container.replaceChildren();
    const q = document.getElementById("job-search").value.toLowerCase();
    const filtered = jobs.filter(j => `${j.company} ${j.role} ${j.location}`.toLowerCase().includes(q));
    document.getElementById("job-count").textContent = `${filtered.length} opportunities`;
    if (!filtered.length) { container.append(emptyState("No saved opportunities yet. Add one above to get started.")); return; }
    filtered.forEach(job => {
      const card = document.createElement("article"); card.className = "data-card";
      const h = document.createElement("h3"); h.textContent = job.role;
      const p1 = document.createElement("p"); p1.textContent = `${job.company} · ${job.location || "Location not specified"}`;
      const p2 = document.createElement("p"); p2.textContent = `Deadline: ${job.deadline || "Not specified"}`;
      card.append(h,p1,p2);
      if (job.link) { const a = document.createElement("a"); a.href=job.link; a.target="_blank"; a.rel="noopener noreferrer"; a.textContent="Open application link ↗"; a.className="text-button"; card.append(a); }
      const actions = document.createElement("div"); actions.className="card-actions";
      const tracked = applications.some(a => a.jobId === job.id);
      actions.append(addButton(tracked ? "Already tracking" : "＋ Track application","small-btn",() => track(job.id)));
      actions.append(addButton("Delete","small-btn danger",() => { if(confirm("Delete this opportunity?")){jobs=jobs.filter(j=>j.id!==job.id);save();renderJobs();} }));
      card.append(actions); container.append(card);
    });
  }
  function track(id) {
    if (applications.some(a=>a.jobId===id)) { toast("This job is already in your tracker."); return; }
    const job=jobs.find(j=>j.id===id); if(!job)return;
    applications.unshift({id:Date.now(),jobId:id,company:job.company,role:job.role,status:"Applied",date:new Date().toISOString().slice(0,10)});
    save(); renderApplications(); renderJobs(); toast("Application added to your tracker.");
  }
  function renderApplications() {
    const container=document.getElementById("applications-list"); container.replaceChildren();
    const q=document.getElementById("application-search").value.toLowerCase();
    const status=document.getElementById("application-filter").value;
    const filtered=applications.filter(a=>`${a.company} ${a.role}`.toLowerCase().includes(q)&&(status==="All"||a.status===status));
    if(!filtered.length){container.append(emptyState("No applications match your search. Track a saved opportunity to begin."));return;}
    filtered.forEach(app=>{
      const card=document.createElement("article");card.className="data-card";
      const h=document.createElement("h3");h.textContent=app.role;
      const p=document.createElement("p");p.textContent=`${app.company} · Applied ${app.date}`;
      const row=document.createElement("div");row.className="card-actions";
      const select=document.createElement("select");select.className="status-select";
      ["Applied","Online Assessment","Shortlisted","Interview","Selected","Rejected"].forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s;o.selected=app.status===s;select.append(o);});
      select.addEventListener("change",()=>{app.status=select.value;save();renderApplications();});
      row.append(select,addButton("Delete","small-btn danger",()=>{if(confirm("Delete this application record?")){applications=applications.filter(a=>a.id!==app.id);save();renderApplications();}}));
      card.append(h,p,row);container.append(card);
    });
  }
  function renderDeadlines() {
    const container=document.getElementById("deadlines-list");container.replaceChildren();
    const upcoming=jobs.filter(j=>j.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline));
    if(!upcoming.length){container.append(emptyState("No deadlines yet. Add a deadline to one of your opportunities."));return;}
    upcoming.forEach(j=>{
      const card=document.createElement("article");card.className="data-card";
      const h=document.createElement("h3");h.textContent=`${j.company} · ${j.role}`;
      const d=document.createElement("p");d.textContent=`Deadline: ${j.deadline}`;
      const days=Math.ceil((new Date(j.deadline+"T23:59:59")-new Date())/86400000);
      const r=document.createElement("span");r.className="status-pill";r.textContent=days<0?"Deadline passed":days===0?"Due today":`${days} day(s) left`;
      card.append(h,d,r);container.append(card);
    });
  }
  function render() {renderJobs();renderApplications();renderDeadlines();}
  render();
  return {
    getApplications:()=>applications,
    getJobs:()=>jobs,
    getDeadlines:()=>jobs.filter(j=>j.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline)),
    render
  };
}
