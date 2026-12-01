
import { readFile, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

// Get current directory in ES Modules
const __dirname = dirname(fileURLToPath(import.meta.url));

// Database file path
const DB_PATH = join(__dirname, "accounts.json");

// Read accounts from JSON file
export async function getAccounts() {
  const data = await readFile(DB_PATH, "utf8");
  return JSON.parse(data);
}

// Save updated accounts to JSON file
export async function saveAccounts(accounts) {
  await writeFile(
    DB_PATH,
    JSON.stringify(accounts, null, 2)
  );
}
