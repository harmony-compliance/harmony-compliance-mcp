#!/usr/bin/env node
// Harmony Compliance MCP bridge: newline-delimited JSON-RPC on stdio <-> https://harmonycompliance.co.uk/mcp
// Zero dependencies. Node.js 18+. No validator or rule-pack code is included.
import readline from "node:readline";

const ENDPOINT = process.env.HARMONY_MCP_URL || "https://harmonycompliance.co.uk/mcp";
const KEY = process.env.HARMONY_API_KEY || "";
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

async function forward(line) {
  const headers = { "content-type": "application/json", accept: "application/json, text/event-stream" };
  if (KEY) headers.authorization = "Bearer " + KEY;
  let id = null;
  try { id = JSON.parse(line).id ?? null; } catch {}
  try {
    const res = await fetch(ENDPOINT, { method: "POST", headers, body: line });
    const text = (await res.text()).trim();
    if (res.status === 202 || text === "") return; // notification accepted, no reply
    if (text.startsWith("event:") || text.startsWith("data:")) {
      for (const row of text.split(/\r?\n/)) if (row.startsWith("data:")) process.stdout.write(row.slice(5).trim() + "\n");
      return;
    }
    process.stdout.write(text.replace(/\r?\n/g, " ") + "\n");
  } catch (err) {
    if (id !== null) process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32000, message: "Harmony Compliance gateway unreachable: " + err.message } }) + "\n");
  }
}

let chain = Promise.resolve();
rl.on("line", (line) => { if (line.trim()) chain = chain.then(() => forward(line.trim())); });
rl.on("close", () => { chain.then(() => process.exit(0)); });




























