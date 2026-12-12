const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

test("GET / returns the application welcome response", async () => {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "running");
    assert.equal(body.message, "Hello from Node.js Demo App!");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("GET /health returns healthy", async () => {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, "healthy");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
