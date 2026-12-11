import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import { createPollStore } from "./poll.mjs";
import { createContactServer } from "./server.mjs";

const config = {
  allowedOrigins: new Set(["https://filius.app"]),
  fromAddress: "smtp-user@example.invalid",
  toAddress: "recipient@example.invalid",
  rateLimitMax: 5,
  rateLimitWindowMs: 15 * 60 * 1000,
  retentionDays: 180,
  pollRateLimitMax: 2,
  pollRateLimitWindowMs: 60 * 60 * 1000,
};

async function withServer(pollStore, run) {
  const server = createContactServer({
    config,
    pollStore,
    sendMail: async () => {
      throw new Error("polls must never send mail");
    },
    logger: { info() {}, error() {} },
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    await run(`http://127.0.0.1:${server.address().port}`);
  } finally {
    server.close();
    await once(server, "close");
  }
}

function vote(baseUrl, fields, headers = {}) {
  return fetch(`${baseUrl}/api/poll`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      Origin: "https://filius.app",
      "CF-Connecting-IP": "203.0.113.20",
      ...headers,
    },
    body: new URLSearchParams(fields),
  });
}

test("votes are counted and persisted as totals only", async () => {
  const directory = await mkdtemp(join(tmpdir(), "filius-poll-"));
  const file = join(directory, "polls.json");
  try {
    await withServer(createPollStore({ file }), async (baseUrl) => {
      const response = await vote(baseUrl, {
        poll: "redesign-2026",
        choice: "lens",
        locale: "en",
      });
      assert.equal(response.status, 200);
      const body = await response.json();
      assert.equal(body.ok, true);
      assert.equal(body.total, 1);
      assert.equal(body.counts.lens, 1);
      assert.equal(body.counts.glass, 0);

      const results = await fetch(`${baseUrl}/api/poll?poll=redesign-2026`);
      assert.equal(results.status, 200);
      assert.equal((await results.json()).counts.lens, 1);
    });

    const stored = await readFile(file, "utf8");
    assert.deepEqual(JSON.parse(stored), {
      "redesign-2026": { glass: 0, classroom: 0, lens: 1, classic: 0 },
    });
    assert.doesNotMatch(stored, /203\.0\.113\.20/);

    // A restarted service continues from the stored totals.
    const reloaded = createPollStore({ file });
    assert.equal(reloaded.results("redesign-2026").total, 1);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("unknown polls and choices are rejected", async () => {
  await withServer(createPollStore({ file: "" }), async (baseUrl) => {
    const badChoice = await vote(baseUrl, {
      poll: "redesign-2026",
      choice: "dark-navy",
    });
    assert.equal(badChoice.status, 400);
    const badPoll = await fetch(`${baseUrl}/api/poll?poll=nope`);
    assert.equal(badPoll.status, 404);
  });
});

test("votes from other origins are refused", async () => {
  const store = createPollStore({ file: "" });
  await withServer(store, async (baseUrl) => {
    const response = await vote(
      baseUrl,
      { poll: "redesign-2026", choice: "glass" },
      { Origin: "https://example.invalid" },
    );
    assert.equal(response.status, 403);
  });
  assert.equal(store.results("redesign-2026").total, 0);
});

test("votes per connection are rate limited", async () => {
  await withServer(createPollStore({ file: "" }), async (baseUrl) => {
    const fields = { poll: "redesign-2026", choice: "glass" };
    assert.equal((await vote(baseUrl, fields)).status, 200);
    assert.equal((await vote(baseUrl, fields)).status, 200);
    const limited = await vote(baseUrl, fields);
    assert.equal(limited.status, 429);
    assert.ok(Number(limited.headers.get("retry-after")) > 0);
  });
});

test("a form post without JavaScript gets an HTML results page", async () => {
  await withServer(createPollStore({ file: "" }), async (baseUrl) => {
    const response = await vote(
      baseUrl,
      { poll: "redesign-2026", choice: "classroom", locale: "de" },
      { Accept: "text/html" },
    );
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /text\/html/);
    const html = await response.text();
    assert.match(html, /Danke für deine Stimme/);
    assert.match(html, /B · Klassenzimmer/);
    assert.match(html, /href="\/news\/filius-redesign-preview\/"/);
  });
});
