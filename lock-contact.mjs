// Låser navne og telefonnumre fra privat/kontakt.json med gæstekoden, så de ikke kan læses i sidens filer.
// Locks the names and phone numbers in privat/kontakt.json with the guest code.
//
//   node lock-contact.mjs             efter en rettelse i privat/kontakt.json
//   node lock-contact.mjs --new-code  laver en ny gæstekode, så gamle links holder op med at virke
import { readFileSync, writeFileSync } from "node:fs";
import { randomInt, webcrypto as crypto } from "node:crypto";

const FILE = "privat/kontakt.json", ROUNDS = 600000;
const secret = JSON.parse(readFileSync(FILE, "utf8"));

if (!secret.code || process.argv.includes("--new-code")) {
  const letters = "abcdefghjkmnpqrstuvwxyz23456789"; // uden tegn, der ligner hinanden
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

const address = (secret.address || "https://SIDENS-ADRESSE").replace(/\/$/, "");
writeFileSync("privat/gaestelink.md", `# Link til gæster

Send dette link til gæsterne. Det åbner guiden på deres eget sprog og viser telefonnumrene.
Læg det ikke ud offentligt.

    ${address}/#kode=${secret.code}

Gæstekode, hvis de vil skrive den selv: **${secret.code}**
`);
console.log("Låst. Kør nu: node build.mjs");
