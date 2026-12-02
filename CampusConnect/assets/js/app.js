import {initAuth} from "./auth.js";
import {initNavigation,showPage} from "./navigation.js";
import {initTopics} from "./topics.js";
import {initOpportunities} from "./opportunities.js";
import {initCoding} from "./coding.js";
import {renderDashboard} from "./dashboard.js";

let activeUser=null,topics=null,opportunities=null,coding=null;
function showApp(user){
  activeUser=user;
  document.getElementById("auth-view").classList.add("hidden");
  document.getElementById("app-view").classList.remove("hidden");
  document.getElementById("today-label").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  topics=initTopics(user.email,refreshDashboard);
  opportunities=initOpportunities(user.email,refreshDashboard);
  coding=initCoding(user.email,refreshDashboard);
  refreshDashboard();
}
function refreshDashboard(){
  if(!activeUser||!topics||!opportunities||!coding)return;
  renderDashboard({
    user:activeUser,
    opportunities:opportunities.getJobs(),
    applications:opportunities.getApplications(),
    problems:coding.getProblems(),
    aptitudeProgress:topics.getAptitudeProgress(),
    codingProgress:topics.getCodingProgress()
  });
}
initNavigation(showPage);
initAuth(showApp);
