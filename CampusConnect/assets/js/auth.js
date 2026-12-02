import {getUsers, saveUsers, getSession, saveSession, clearSession} from "./storage.js";
import {toast} from "./ui.js";

export let currentUser = getSession();

export function initAuth(onLogin) {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const switchBtn = document.getElementById("auth-switch");
  let mode = "login";

  function setMode(next) {
    mode = next;
    loginForm.classList.toggle("hidden", mode !== "login");
    signupForm.classList.toggle("hidden", mode !== "signup");
    document.getElementById("auth-title").textContent = mode === "login" ? "Welcome back" : "Create your account";
    document.getElementById("auth-subtitle").textContent = mode === "login" ? "Log in to continue your placement journey." : "A few details and you're ready to go.";
    document.getElementById("auth-switch-text").textContent = mode === "login" ? "New to CampusConnect?" : "Already have an account?";
    switchBtn.textContent = mode === "login" ? "Create an account" : "Log in";
    document.getElementById("login-message").textContent = "";
    document.getElementById("signup-message").textContent = "";
  }
  switchBtn.addEventListener("click", () => setMode(mode === "login" ? "signup" : "login"));

  signupForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const password = document.getElementById("signup-password").value;
    const users = getUsers();
    if (users.some(u => u.email === email)) {
      document.getElementById("signup-message").textContent = "An account with this email already exists.";
      return;
    }
    users.push({name, email, password});
    saveUsers(users);
    signupForm.reset();
    document.getElementById("login-email").value = email;
    toast("Account created. Please log in.");
    setMode("login");
  });

  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const user = getUsers().find(u => u.email === email && u.password === password);
    if (!user) {
      document.getElementById("login-message").textContent = "Email or password is incorrect.";
      return;
    }
    currentUser = {name: user.name, email: user.email};
    saveSession(currentUser);
    loginForm.reset();
    onLogin(currentUser);
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    currentUser = null;
    clearSession();
    document.getElementById("app-view").classList.add("hidden");
    document.getElementById("auth-view").classList.remove("hidden");
    setMode("login");
  });

  if (currentUser) onLogin(currentUser);
}
