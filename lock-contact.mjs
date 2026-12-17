// Locks the names and phone numbers in private/contact.json with the guest code,
// so they cannot be read in the site's files.
//
//   node lock-contact.mjs             after editing private/contact.json
//   node lock-contact.mjs --new-code  makes a new guest code, so old links stop working
import { readFileSync, writeFileSync } from "node:fs";
import { randomInt, webcrypto as crypto } from "node:crypto";

const FILE = "private/contact.json", ROUNDS = 600000;
const secret = JSON.parse(readFileSync(FILE, "utf8"));

if (!secret.code || process.argv.includes("--new-code")) {
  const letters = "abcdefghjkmnpqrstuvwxyz23456789"; // no look-alike characters
  const part = () => Array.from({ length: 4 }, () => letters[randomInt(letters.length)]).join("");
  secret.code = [part(), part(), part()].join("-");
  writeFileSync(FILE, JSON.stringify(secret, null, 2) + "\n");
}

const b64 = (b) => Buffer.from(b).toString("base64");
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret.code.replace(/-/g, "")), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ROUNDS }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(secret.people)));
writeFileSync("content/contact-locked.json", JSON.stringify({ salt: b64(salt), iv: b64(iv), rounds: ROUNDS, data: b64(data) }) + "\n");

const address = (secret.address || "https://SITE-ADDRESS").replace(/\/$/, "");
writeFileSync("private/guest-link.md", `# Guest link

Only used when phoneNumbers is true in content/site.js. Otherwise send guests the normal address.

Send this link to guests. It opens the guide in their own language and shows the phone numbers.
Do not post it publicly.

    ${address}/#code=${secret.code}

Guest code, if they prefer to type it: **${secret.code}**
`);
console.log("Locked. Now run: node build.mjs");
