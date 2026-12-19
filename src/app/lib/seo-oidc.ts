import { createRemoteJWKSet, jwtVerify } from "jose";

const ISSUER = "https://token.actions.githubusercontent.com";
const AUDIENCE = "https://www.villalithos.com/api/seo";
const OWNER_ID = "263049189";
const REPOSITORY_ID = "1494740537";
const REF = "refs/heads/main";
const EVENTS = new Set(["schedule", "workflow_dispatch", "push"]);
const signingKeys = createRemoteJWKSet(new URL(ISSUER + "/.well-known/jwks"), {
  timeoutDuration: 5000,
  cooldownDuration: 30000,
  cacheMaxAge: 600000,
});

// Only called for GET requests on the two SEO routes. Never use an issuer,
// audience or key URL supplied by the client. The numeric IDs survive renames.
export async function collectorAuthorized(token: string): Promise<boolean> {
  if (!token || token.length > 12000 || token.split(".").length !== 3) return false;
  try {
    const { payload: p } = await jwtVerify(token, signingKeys, {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["RS256"],
      requiredClaims: ["sub", "exp", "iat", "nbf"],
      maxTokenAge: 600,
      clockTolerance: 5,
    });
    if (p.aud !== AUDIENCE || p.repository_id !== REPOSITORY_ID ||
        p.repository_owner_id !== OWNER_ID || p.repository_visibility !== "private" ||
        p.ref !== REF || p.ref_type !== "branch" || p.runner_environment !== "github-hosted" ||
        typeof p.event_name !== "string" || !EVENTS.has(p.event_name) ||
        typeof p.repository !== "string" || typeof p.repository_owner !== "string") return false;

    const [owner, repo, extra] = p.repository.split("/");
    if (!owner || !repo || extra !== undefined || owner !== p.repository_owner) return false;
    const workflow = p.repository + "/.github/workflows/fetch-seo-data.yml@" + REF;
    if (p.workflow_ref !== workflow ||
        (p.job_workflow_ref !== undefined && p.job_workflow_ref !== workflow)) return false;

    // GitHub supports both immutable and legacy subject formats. In either
    // case the signed repository and owner IDs above are mandatory.
    return p.sub === `repo:${owner}@${OWNER_ID}/${repo}@${REPOSITORY_ID}:ref:${REF}` ||
      p.sub === `repo:${p.repository}:ref:${REF}`;
  } catch {
    // Do not expose the JWT, its claims, signing keys or verification errors.
    return false;
  }
}
