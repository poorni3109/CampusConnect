let charts = {};
function makeChart(id, config) {
  const canvas=document.getElementById(id); if(!canvas || !window.Chart)return;
  if(charts[id]) charts[id].destroy();
  charts[id]=new Chart(canvas,config);
}
const palette=["#6d5ce7","#35ad86","#f0a04b","#5798df","#e47a8b","#9b83c8"];
const baseOptions={responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{usePointStyle:true,boxWidth:7,padding:16,font:{family:"DM Sans",size:10}}}}};
export function renderAnalytics({applications,problems,aptitudeProgress,codingProgress}){
  const statuses=["Applied","Online Assessment","Shortlisted","Interview","Selected","Rejected"];
  const statusCounts=statuses.map(s=>applications.filter(a=>a.status===s).length);
  const statusData={labels:statuses,datasets:[{data:statusCounts,backgroundColor:palette,borderWidth:0,hoverOffset:5}]};
  const doughnut={...baseOptions,cutout:"67%"};
  makeChart("dashboard-status-chart",{type:"doughnut",data:statusData,options:doughnut});
  makeChart("analytics-status-chart",{type:"doughnut",data:statusData,options:doughnut});
  const diff=["Easy","Medium","Hard"];
  makeChart("analytics-difficulty-chart",{type:"bar",data:{labels:diff,datasets:[{label:"Problems solved",data:diff.map(d=>problems.filter(p=>p.difficulty===d).length),backgroundColor:["#83c9ae","#8e83ec","#f0ad68"],borderRadius:7,maxBarThickness:48}]},options:{...baseOptions,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0},grid:{color:"#f0f0f5"}},x:{grid:{display:false}}}}});
  const prepLabels=["Aptitude completed","Aptitude remaining","DSA completed","DSA remaining"];
  makeChart("analytics-prep-chart",{type:"bar",data:{labels:prepLabels,datasets:[{data:[aptitudeProgress.done,Math.max(0,aptitudeProgress.total-aptitudeProgress.done),codingProgress.done,Math.max(0,codingProgress.total-codingProgress.done)],backgroundColor:["#35ad86","#e9eaf1","#6d5ce7","#e9eaf1"],borderRadius:6}]},options:{...baseOptions,indexAxis:"y",plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,ticks:{precision:0},grid:{color:"#f0f0f5"}},y:{grid:{display:false}}}}});
  const lastDays=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);lastDays.push(d.toISOString().slice(0,10));}
  const daily=lastDays.map(day=>problems.filter(p=>p.date===day).length);
  makeChart("analytics-trend-chart",{type:"line",data:{labels:lastDays.map(d=>new Date(d+"T00:00:00").toLocaleDateString(undefined,{weekday:"short"})),datasets:[{label:"Problems solved",data:daily,borderColor:"#6d5ce7",backgroundColor:"#6d5ce722",fill:true,tension:.35,pointRadius:4}]},options:{...baseOptions,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0},grid:{color:"#f0f0f5"}},x:{grid:{display:false}}}}});
  const done=aptitudeProgress.done+codingProgress.done,total=aptitudeProgress.total+codingProgress.total;
  makeChart("dashboard-progress-chart",{type:"doughnut",data:{labels:["Completed","Remaining"],datasets:[{data:[done,Math.max(0,total-done)],backgroundColor:["#6d5ce7","#eeedf6"],borderWidth:0}]},options:doughnut});
  const legend=document.getElementById("dashboard-progress-legend");
  if(legend)legend.textContent=`${done} of ${total} topics completed`;
}
