// What Claude's directory reviews in this repository: the manifests are valid and declare Plinda's server, the README names the AI
// models and services Plinda uses, and no text tells anyone to add a server. No dependencies: `node scripts/check-plugin.mjs`.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const check = (ok, problem) => void (ok || problems.push(problem));
const text = (file) => readFileSync(join(root, file), "utf8");
function json(file) {
  try {
    return JSON.parse(text(file));
  } catch (error) {
    problems.push(`${file}: ${error.message}`);
    return null;
  }
}

// The manifests
const MANIFESTS = ["plugin.json", ".cursor-plugin/plugin.json", ".grok-plugin/plugin.json"];
for (const file of MANIFESTS) {
  const manifest = json(file);
  if (!manifest) continue;
  check(manifest.name === "plinda", `${file}: name is not "plinda"`);
  for (const field of ["version", "description", "homepage", "repository", "license"]) check(typeof manifest[field] === "string" && manifest[field], `${file}: no ${field}`);
  check(manifest.author?.name, `${file}: no author.name`);
  for (const name of ["GPT-6 Luna", "OpenAI", "OpenRouter"]) check(manifest.description?.includes(name), `${file}: the description does not name ${name}`);
}

// The servers: one each, at its fixed https address
for (const [file, url] of [[".mcp.json", "https://app.plinda.com/mcp/claude"], ["mcp.json", "https://app.plinda.com/mcp"]]) {
  const servers = json(file)?.mcpServers;
  if (!servers) {
    problems.push(`${file}: no mcpServers`);
    continue;
  }
  check(Object.keys(servers).join() === "plinda", `${file}: declares something other than plinda`);
  check(servers.plinda?.url === url, `${file}: the address is not ${url}`);
}

// The README names who writes, who reads and who asks
const readme = text("README.md");
for (const said of [
  /Plinda sends your request to \*\*GPT-6 Luna\*\*, a model by \*\*OpenAI\*\* run through \*\*OpenRouter\*\*, which writes/,
  /\*\*Claude Haiku 5\.5\*\*, a model by \*\*Anthropic\*\* run through \*\*OpenRouter\*\*/,
  /\*\*querying\.ai\*\*/,
  /\*\*AnswerLine\*\*/,
]) check(said.test(readme), `README.md: does not say ${said}`);

// No text adds a server
const ADDS_A_SERVER = [
  [/\bmcp\s+(add|login)\b/i, "a command that adds a server"],
  [/custom (mcp )?(connector|server|plugin)/i, "steps to add a connector"],
  [/mcpServers|mcp_settings/, "a server configuration to paste"],
  [/app\.plinda\.com\/(api\/)?mcp/i, "a server address"],
  [/\/docs\/mcp|plinda\.com\/(en\/|es\/)?mcp/i, "a link to the install docs"],
  [/Authorization:|Bearer /, "a token to configure"],
];
const skills = readdirSync(join(root, "skills"), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => `skills/${entry.name}/SKILL.md`);
for (const file of skills) check(existsSync(join(root, file)), `${file}: missing`);
for (const file of ["README.md", ...MANIFESTS, ...skills].filter((file) => existsSync(join(root, file)))) {
  // The Cursor manifest points to its configuration by this key.
  const said = text(file).replace('"mcpServers": "./mcp.json"', "");
  for (const [pattern, what] of ADDS_A_SERVER) check(!pattern.test(said), `${file}: has ${what} (${said.match(pattern)?.[0]})`);
}

if (problems.length) {
  console.error(problems.map((problem) => `- ${problem}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${MANIFESTS.length} manifests, 2 server files, the README and ${skills.length} skills.`);
