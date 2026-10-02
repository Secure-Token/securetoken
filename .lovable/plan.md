# Task 1: API Gateway, Universal IDE Proxy, Token Metering

Scope: Task 1 only. The uploaded Tasks 2-4 are noted for later; the data model below leaves hooks for them (request IDs, sessions, artifacts, ledger) so they plug in without rework.

## What gets built

1. **Sign-in and developer console** (web app)
   - Google sign-in (OAuth) plus email, via Lovable Cloud.
   - Organizations with members (owner/admin/member roles in a separate roles table).
   - "API Keys" page: create, name, revoke virtual keys (`sk-gw-...`). Full key shown once; only a hash is stored.
   - "Limits" page: per-user and per-org requests/minute and daily token/cost budgets.
   - "Usage" page: live token counts per key, session, model; request list with drill-down.
   - "Audit Log" page: read-only, filterable timeline.

2. **OpenAI-compatible proxy** (`/api/public/v1/...`)
   - `POST /v1/chat/completions`, `GET /v1/models`, plus `POST /v1/messages` (Anthropic-native) so Cursor, Continue, Cline, Claude Code, aider, and the OpenAI/Anthropic CLIs work by changing base URL + key.
   - Model prefix routes the call: `openai/*`, `anthropic/*`, `google/*`, others via adapter.
   - Translators: OpenAI <-> Anthropic Messages (system, tools/tool_calls, images, stop reasons, streaming SSE events), OpenAI passthrough, Gemini adapter.
   - Streaming and non-streaming both supported; client disconnect aborts upstream.
   - Optional `X-Session-Id` header groups requests into a session (auto-generated if missing).

3. **Provider keys in a secret manager**
   - Real OpenAI/Anthropic/Gemini keys stored as project secrets, read only inside server handlers, never sent to browsers or logged.

4. **Rate limiting and budgets**
   - Checked before forwarding: requests/minute (per key, user, org) and daily token + USD budget (per user, org).
   - Exceeded -> `429` with `Retry-After` (rate) or `402`-style budget error, in the provider's error format; every block is audited.
   - Atomic counters in Postgres functions (fixed 1-minute windows, daily buckets in UTC).

5. **Real-time token metering**
   - Reads usage from provider responses: OpenAI `usage` (with `stream_options.include_usage` injected for streams), Anthropic `message_start` / `message_delta` usage, Gemini `usageMetadata`.
   - Fallback estimate (marked `estimated`) if a stream ends without usage.
   - Each request row: user, org, key, session, model, provider, input/output/cached tokens, cost, latency, status. Cost from a model price table.
   - Usage page updates live (realtime subscription).

6. **Append-only audit log**
   - Events: request received, auth result, routing decision (model -> provider), policy/limit block, upstream error, completion.
   - Table blocks UPDATE/DELETE via trigger and grants; each row stores `prev_hash` + `hash` (SHA-256 chain) so tampering is detectable; a "Verify chain" button in the console.

## Flow

```text
IDE/CLI --(sk-gw key)--> /api/public/v1/*
   -> hash key, resolve user/org        [audit: auth]
   -> rate + budget check               [audit: block?]
   -> route by model prefix             [audit: routing]
   -> translate -> provider (secret key)
   <- stream/translate back, tap usage
   -> write request + tokens + cost     [audit: completed]
```

## Decisions assumed (tell me to change)
- You supply your own OpenAI / Anthropic / Gemini keys (I'll request them securely after build).
- Pricing table seeded with current public prices, editable by org admins.
- Distinctive dark "terminal/infra" console look, monospaced accents.

## Technical details
- Lovable Cloud enabled: auth (Google + email), Postgres, realtime.
- Tables: `organizations`, `org_members`, `user_roles` (+ `has_role`), `api_keys` (sha256 hash, prefix, revoked_at), `rate_limits`, `rate_counters`, `budget_usage_daily`, `model_prices`, `sessions`, `requests` (token record; future FK target for artifacts/claims), `audit_log` (append-only, hash-chained via `BEFORE INSERT` trigger, `REVOKE UPDATE, DELETE`). All with GRANTs + RLS scoped by org membership.
- Proxy as TanStack server routes under `src/routes/api/public/v1/` (key verified in handler, Zod-validated bodies); privileged writes with the admin client loaded inside the handler.
- Translator modules in `src/lib/gateway/*.server.ts` (openai, anthropic, gemini, sse tap, usage extract, limits, audit).
- Console data via `createServerFn` with `requireSupabaseAuth`; protected pages under `_authenticated/`.
- Tests: vitest for translators, SSE usage parsing, and limit math; end-to-end curl against the proxy with a real key.
