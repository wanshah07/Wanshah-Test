import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { unsafeListen } from "../src/config.js";

// With login off, everyone who reaches the port is the owner (26 Dec 2026).

const off = { authMode: "off", host: "0.0.0.0", allowNoLogin: false };
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

describe("a server with login off stays on this computer", () => {
  it("refuses an address others can reach, in production, and says what to do", () => {
    for (const host of ["0.0.0.0", "::", "192.168.1.5", "slides.example.com", "127.evil.example"]) {
      expect(unsafeListen({ ...off, host }, "production"), host).toMatch(/AUTH_MODE=local.*HOST=127\.0\.0\.1.*ALLOW_NO_LOGIN=1/s);
    }
  });

  it("starts on a loopback address, with login on, when told the port is private, and in development", () => {
    for (const host of ["127.0.0.1", "localhost", "::1"]) expect(unsafeListen({ ...off, host }, "production"), host).toBe("");
    expect(unsafeListen({ ...off, authMode: "local" }, "production")).toBe("");
    expect(unsafeListen({ ...off, allowNoLogin: true }, "production")).toBe("");
    expect(unsafeListen(off, "development")).toBe("");
    expect(unsafeListen(off, undefined)).toBe("");
  });

  it("docker compose publishes the port on this computer only, for as long as it switches the refusal off", () => {
    const compose = read("docker-compose.yml");
    expect(compose).toContain("ALLOW_NO_LOGIN: ${ALLOW_NO_LOGIN:-1}");
    expect(compose.match(/^\s+- "(.+:8787)"$/gm)?.map((l) => l.trim())).toEqual(['- "127.0.0.1:8787:8787"']);
  });
});

describe("the @claude job never runs a stranger's code", () => {
  const yml = read(".github/workflows/claude.yml");
  it("stops on a pull request from a fork before anything is checked out", () => {
    const steps = yml.slice(yml.indexOf("    steps:")).split(/\n(?= {6}- name:)/).slice(1);
    expect(steps.map((s) => /name: (.+)/.exec(s)?.[1])).toEqual(["Is this a fork's pull request?", "Checkout repository", "Run Claude Code"]);
    for (const s of steps.slice(1)) expect(s).toContain("if: steps.origin.outputs.own == 'true'");
  });
  it("leaves no git token behind and allows no package script", () => {
    expect(yml).toContain("persist-credentials: false");
    const tools = /--allowedTools "([^"]+)"/.exec(yml)?.[1] ?? "";
    expect(tools).toContain("Bash(git status)");
    expect(tools).not.toMatch(/npm|npx|node/);
  });
});
