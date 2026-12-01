import path from "path";
import fs from "fs";


// Database file path
const DB_PATH = path.join(
  import.meta.dirname,
  "../data/users.json"
);

// Read users synchronously
export function readUsers() {
  const data = fs.readFileSync(DB_PATH, "utf8").trim();

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}


// Write users to JSON file
export function writeUsers(users) {
  fs.writeFileSync(
    DB_PATH,
    JSON.stringify(users, null, 2),
    "utf8"
  );
}


// Find user by email
export function findByEmail(email) {
  return readUsers().find((u) => u.email === email) || null;
}

// Find user by ID
export function findById(id) {
  return readUsers().find((u) => u.id === id) || null;
}