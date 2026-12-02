const USERS_KEY = "campusconnect_users";
const SESSION_KEY = "campusconnect_session";

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}
export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
export function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}
export function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
export function getData(key, fallback = []) {
  return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
}
export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
export function userKey(section, email) {
  return `cc_${section}_${email}`;
}
