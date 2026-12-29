const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

function createHandler(results) {
  const sent = [];
  const saved = [];
  const mocks = {
    "next/server": { NextResponse: { json: (body, options) => ({ body, status: options?.status ?? 200 }) } },
    resend: { Resend: class {
      emails = { send: async (message) => {
        sent.push(message);
        const result = results.shift();
        if (result instanceof Error) throw result;
        return result;
      } };
    } },
    "@/lib/data": { VACANTES: [{ id: "asesor-mx", titulo: "Asesor México" }] },
    "@/lib/validations": { applicationSchema: { safeParse: () => ({
      success: true,
      data: { nombre: "Ana Ejemplo", email: "ana@example.test", tel: "1234567", vacante: "asesor-mx" },
    }) } },
    "@/lib/db": { db: { application: { create: async (record) => { saved.push(record); } } } },
  };
  const source = readFileSync(join(__dirname, "..", "app", "api", "postular", "route.ts"), "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const module = { exports: {} };
  const env = { DATABASE_URL: "mock", RESEND_API_KEY: "mock", MAIL_FROM: "sender@example.test", HR_EMAIL: "hr@example.test" };
  const mockRequire = (name) => {
    if (!(name in mocks)) throw new Error(`Unexpected dependency: ${name}`);
    return mocks[name];
  };
  new Function("require", "module", "exports", "process", "console", output)(
    mockRequire, module, module.exports, { env }, { error() {} },
  );
  return { post: module.exports.POST, sent, saved };
}

function request(withPdf = true) {
  const form = new FormData();
  if (withPdf) form.set("cv", new Blob(["%PDF-1.7\nexample"], { type: "application/pdf" }), "cv.pdf");
  return { formData: async () => form };
}

test("sends the PDF to HR before the confirmation", async () => {
  const { post, sent, saved } = createHandler([{ error: null }, { error: null }]);
  const response = await post(request());
  assert.equal(response.status, 200);
  assert.equal(saved.length, 1);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].to, "hr@example.test");
  assert.equal(sent[0].attachments[0].filename, "cv.pdf");
  assert.deepEqual(sent[0].attachments[0].content, Buffer.from("%PDF-1.7\nexample"));
  assert.equal(sent[1].to, "ana@example.test");
});

for (const failure of [new Error("delivery failed"), { error: { message: "delivery failed" } }]) {
  test("reports a saved application when delivery to HR fails", async () => {
    const { post, sent, saved } = createHandler([failure]);
    const response = await post(request());
    assert.equal(response.status, 503);
    assert.equal(response.body.applicationSaved, true);
    assert.equal(response.body.cvDelivered, false);
    assert.equal(saved.length, 1);
    assert.equal(sent.length, 1);
  });
}

test("reports confirmation failure after HR received the CV", async () => {
  const { post, sent } = createHandler([{ error: null }, { error: { message: "confirmation failed" } }]);
  const response = await post(request());
  assert.equal(response.status, 502);
  assert.equal(response.body.applicationSaved, true);
  assert.equal(sent.length, 2);
});

test("rejects a missing PDF before saving or sending", async () => {
  const { post, sent, saved } = createHandler([]);
  const response = await post(request(false));
  assert.equal(response.status, 400);
  assert.equal(saved.length, 0);
  assert.equal(sent.length, 0);
});
