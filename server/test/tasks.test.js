const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");

process.env.PORT ||= "3000";

const app = require("../src/index");
const taskService = require("../src/services/task.service");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api/tasks`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
});

test("GET returns the current tasks", async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);
});

test("GET / serves the TaskFlow UI and its API client asset", async () => {
  const page = await fetch(new URL("/", baseUrl));
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-type"), /text\/html/);
  assert.match(await page.text(), /TaskFlow/);

  const client = await fetch(new URL("/src/api/client.js", baseUrl));
  assert.equal(client.status, 200);
  assert.match(await client.text(), /api\/tasks/);
});

test("POST validates the task and creates it with HTTP 201", async () => {
  const invalid = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ priority: "high" }),
  });
  assert.equal(invalid.status, 400);

  const created = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "Preparar demo", priority: "high" }),
  });
  assert.equal(created.status, 201);
  const task = await created.json();
  assert.equal(task.text, "Preparar demo");
  assert.equal(task.done, false);
  assert.ok(task.id);

  const update = await fetch(`${baseUrl}/${task.id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ done: true, text: "Demo preparada" }),
  });
  assert.equal(update.status, 200);
  assert.deepEqual(
    (({ text, done }) => ({ text, done }))(await update.json()),
    { text: "Demo preparada", done: true },
  );
});

test("missing-task DELETE returns HTTP 404 and existing DELETE returns 204", async () => {
  const missing = await fetch(`${baseUrl}/missing-task`, { method: "DELETE" });
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: "Tarea no encontrada" });

  const created = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "Eliminarme" }),
  });
  const task = await created.json();
  const deleted = await fetch(`${baseUrl}/${task.id}`, { method: "DELETE" });
  assert.equal(deleted.status, 204);
  assert.equal(await deleted.text(), "");
});

test("ordering requires a complete permutation of task IDs", async () => {
  const existing = await fetch(baseUrl).then((response) => response.json());
  const first = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "Primera" }),
  }).then((response) => response.json());
  const second = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "Segunda" }),
  }).then((response) => response.json());

  const invalid = await fetch(`${baseUrl}/order`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ids: [first.id] }),
  });
  assert.equal(invalid.status, 400);

  const expectedIds = [first.id, second.id, ...existing.map((task) => task.id)];
  const ordered = await fetch(`${baseUrl}/order`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ids: expectedIds }),
  });
  assert.equal(ordered.status, 200);
  assert.deepEqual((await ordered.json()).map((task) => task.id), expectedIds);
});

test("DELETE /completed removes completed tasks only", async () => {
  const completed = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "Completada" }),
  }).then((response) => response.json());
  const pending = await fetch(baseUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "Pendiente" }),
  }).then((response) => response.json());
  await fetch(`${baseUrl}/${completed.id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ done: true }),
  });
  const expectedIds = (await fetch(baseUrl).then((response) => response.json()))
    .filter((task) => !task.done)
    .map((task) => task.id);

  const response = await fetch(`${baseUrl}/completed`, { method: "DELETE" });
  assert.equal(response.status, 204);
  const remaining = await fetch(baseUrl).then((result) => result.json());
  assert.deepEqual(remaining.map((task) => task.id), expectedIds);
  assert.ok(expectedIds.includes(pending.id));
});
