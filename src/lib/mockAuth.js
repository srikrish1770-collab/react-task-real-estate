/**
 * mockAuth.js
 * ---------------------------------------------------------------------
 * The project has no backend, so this module simulates one entirely on
 * the frontend using localStorage as a fake user table and setTimeout
 * to mimic real network latency (so loading states have something to
 * show). Swap these functions for real API calls if/when a backend is
 * introduced — every page only talks to this file, never to
 * localStorage directly.
 * ---------------------------------------------------------------------
 */

const USERS_KEY = "meneto_mock_users";
const SESSION_KEY = "meneto_session";
const LATENCY = 900;

function delay(ms = LATENCY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Seed a demo account so Login can always be tried without signing up first.
function ensureDemoUser() {
  const users = readUsers();
  if (!users.some((u) => u.email === "demo@meneto.com")) {
    users.push({ name: "Demo User", email: "demo@meneto.com", password: "Demo@1234" });
    writeUsers(users);
  }
}
ensureDemoUser();

export async function signUp({ name, email, password }) {
  await delay();
  const users = readUsers();

  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("An account with this email already exists.");
  }

  users.push({ name, email, password });
  writeUsers(users);
  return { name, email };
}

export async function logIn({ email, password, remember }) {
  await delay();
  const users = readUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const session = { name: user.name, email: user.email, loggedInAt: Date.now() };
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function forgotPassword({ email }) {
  await delay();
  // Always resolve success regardless of whether the email is on file —
  // this avoids leaking which emails are registered.
  return { email };
}

export async function resetPassword({ password }) {
  await delay();
  return { password: Boolean(password) };
}

export function getSession() {
  try {
    return (
      JSON.parse(localStorage.getItem(SESSION_KEY)) ||
      JSON.parse(sessionStorage.getItem(SESSION_KEY))
    );
  } catch {
    return null;
  }
}

export function logOut() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}
