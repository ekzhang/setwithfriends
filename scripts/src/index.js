import { cert, initializeApp } from "firebase-admin/app";
import inquirer from "inquirer";
import { readFileSync } from "node:fs";
import process from "node:process";

import { fixGames } from "./fixGames.js";
import { sanitizeNames } from "./sanitizeNames.js";
import { listAdmins, toggleAdmin } from "./users.js";

// Add scripts as functions to this array
const scripts = [listAdmins, toggleAdmin, sanitizeNames, fixGames];

const projectId = process.env.FIREBASE_PROJECT_ID;
const databaseURL = process.env.FIREBASE_DATABASE_URL;

if (!projectId || !databaseURL) {
  throw new Error(
    "Set FIREBASE_PROJECT_ID and FIREBASE_DATABASE_URL before running admin scripts.",
  );
}

const credential = JSON.parse(readFileSync("./credential.json", "utf8"));
if (credential.project_id !== projectId) {
  throw new Error(
    "The service account must belong to the configured Firebase project.",
  );
}

initializeApp({ credential: cert(credential), projectId, databaseURL });

async function main() {
  const { script } = await inquirer.prompt([
    {
      type: "list",
      name: "script",
      message: "Which script would you like to run?",
      choices: scripts.map((f) => ({ name: f.name, value: f })),
    },
  ]);

  const output = await script();
  if (output !== undefined) {
    console.log(output);
  }
}

main().then(() => process.exit());
