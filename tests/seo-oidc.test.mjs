// Run with Node 24: node --test tests/seo-oidc.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { collectorAuthorized } from "../src/app/lib/seo-oidc.ts";

test("only the signed, private, main-branch collector can read", async (t) => {
  const keys = await generateKeyPair("RS256");
  const wrong = await generateKeyPair("RS256");
  const issuer = "https://token.actions.githubusercontent.com";
  const now = Math.floor(Date.now() / 1000);
  const repo = "owner/private-collector";
  const ref = "refs/heads/main";
  const workflow = repo + "/.github/workflows/fetch-seo-data.yml@" + ref;
  const claims = {
    iss: issuer, aud: "https://www.villalithos.com/api/seo", iat: now, nbf: now - 10, exp: now + 300,
    repository: repo, repository_id: "1494740537", repository_owner: "owner",
    repository_owner_id: "263049189", repository_visibility: "private",
    sub: "repo:owner@263049189/private-collector@1494740537:ref:" + ref,
    ref, ref_type: "branch", runner_environment: "github-hosted", event_name: "schedule",
    workflow_ref: workflow, job_workflow_ref: workflow,
  };
  const sign = (changes = {}, pair = keys) => new SignJWT({ ...claims, ...changes })
    .setProtectedHeader({ alg: "RS256", kid: "fixture" }).sign(pair.privateKey);
  const jwk = { ...await exportJWK(keys.publicKey), kid: "fixture", alg: "RS256", use: "sig" };
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls++;
    assert.equal(String(url), issuer + "/.well-known/jwks");
    assert.equal(options.redirect, "manual");
    assert.equal(options.headers.has("authorization"), false);
    return Response.json({ keys: [jwk] });
  });
  assert.equal(await collectorAuthorized(""), false);
  assert.equal(await collectorAuthorized("not-a-token"), false);
  assert.equal(await collectorAuthorized(await sign()), true);
  assert.equal(await collectorAuthorized(await sign({ event_name: "workflow_dispatch" })), true);
  assert.equal(await collectorAuthorized(await sign({ event_name: "push", job_workflow_ref: undefined,
    sub: "repo:" + repo + ":ref:" + ref })), true);
  assert.equal(await collectorAuthorized(await sign({}, wrong)), false);
  for (const invalid of [
    { iss: "https://example.invalid" }, { aud: "wrong" }, { aud: [claims.aud, "other"] },
    { exp: now - 60 }, { exp: undefined }, { iat: now - 900 }, { nbf: now + 60 },
    { repository_id: "0" }, { repository_owner_id: "0" }, { repository_visibility: "public" },
    { sub: "repo:other/fork:ref:" + ref }, { ref: "refs/heads/other" }, { ref_type: "tag" },
    { workflow_ref: "other" }, { job_workflow_ref: "other" }, { event_name: "pull_request" },
    { runner_environment: "self-hosted" }, { repository_owner: "other" },
  ]) {
    assert.equal(await collectorAuthorized(await sign(invalid)), false, Object.keys(invalid)[0]);
  }
  assert.equal(calls, 1);
});
