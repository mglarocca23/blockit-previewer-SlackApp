# Block Kit Previewer

A Slack app for rapidly trying out [Block Kit](https://docs.slack.dev/block-kit) JSON. Send it raw `blocks` JSON in a DM, @mention it with JSON in a channel, or use `/blockkit` to paste JSON into a modal — it renders the JSON as a real message via `chat.postMessage`, and if Slack rejects the payload, replies with Slack's own validation error.

Runs in **Socket Mode** — no public URL, no ngrok, just two tokens and `npm start`.

## Setup

1. Go to https://api.slack.com/apps → **Create New App** → **From an app manifest** → pick your workspace → paste the contents of [`manifest.yml`](./manifest.yml) → **Create**.
2. **Settings → Socket Mode** → toggle it on. You'll be prompted to generate an app-level token — give it the `connections:write` scope, name it whatever, and copy the token (starts with `xapp-`).
3. **Settings → Install App** → **Install to Workspace** → copy the **Bot User OAuth Token** (starts with `xoxb-`).
4. In this directory:
   ```bash
   cp .env.example .env
   ```
   and paste the two tokens into `.env`:
   ```
   SLACK_BOT_TOKEN=xoxb-...
   SLACK_APP_TOKEN=xapp-...
   ```
5. Install and run:
   ```bash
   npm install
   npm start
   ```
   You should see `⚡️ Block Kit Previewer running (Socket Mode)`.

## Using it

- **DM the app** with a raw JSON blocks array, e.g.:
  ```json
  [{"type": "section", "text": {"type": "mrkdwn", "text": "Hello *world*"}}]
  ```
  It also accepts `{"blocks": [...]}` wrapper form, and JSON inside a ```` ```json ...``` ```` code fence.
- **@mention the app** in any channel it's been invited to, with the same JSON — it replies in-thread with the rendered preview.
- **`/blockkit`** opens a modal with a paste field; submitting DMs you the rendered preview (or the error).

## Error handling

- Malformed JSON → replies with the JSON parser's own error (including position).
- Structurally invalid input (not an array, empty, too many blocks, missing `type` on a block) → caught before ever calling Slack, with a specific message.
- Valid JSON that Slack itself rejects (unsupported block/element type, bad key, exceeded a text/character limit, etc.) → replies with Slack's `invalid_blocks` error plus any detailed `response_metadata.messages` Slack returns, pointing at the specific problem.

See the [block reference](https://docs.slack.dev/reference/block-kit/blocks) and [block elements reference](https://docs.slack.dev/reference/block-kit/block-elements) for valid types, fields, and size limits.

## Notes

- `chat.postMessage` is a Tier 3 method (~50 requests/minute per workspace) — not a concern at personal-testing volume, so no rate limiting is implemented here.
- No signing secret is needed — Socket Mode doesn't use HTTP request signature verification.
- This is a personal dev tool: no test suite, no deployment config, minimal error hardening by design.
