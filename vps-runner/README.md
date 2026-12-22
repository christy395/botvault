# BotVault VPS Runner

This runner is the actual Discord-bot compute layer.

## Architecture

Cloudflare Worker / Next.js
-> D1 stores bot metadata and encrypted tokens
-> VPS runner receives start/stop commands over HTTPS
-> VPS runs the Discord bot process

## Required VPS environment

VPS_API_KEY=your-private-runner-key

The Cloudflare Worker needs:

VPS_API_URL=https://your-vps-domain.example
VPS_API_KEY=the-same-private-runner-key

Never commit either value to GitHub.

## Runner API contract

POST /api/bots/action

Headers:
Authorization: Bearer <VPS_API_KEY>
Content-Type: application/json

Start:
{
  "action": "start",
  "botId": "bot-id",
  "token": "<discord-token>",
  "runtime": "node",
  "name": "My Bot",
  "discordBotId": "discord-id"
}

Stop:
{
  "action": "stop",
  "botId": "bot-id"
}

Restart:
{
  "action": "restart",
  "botId": "bot-id"
}

The runner must never log Discord bot tokens. It should store them only as long as needed to launch the process and keep process secrets out of stdout/stderr.

## Important

A Discord bot token by itself does not contain the bot's custom commands/code. The VPS runner can keep a bot connected, but real user bot code still needs to be uploaded or installed for that bot.

The Cloudflare Worker is the control plane. The VPS is the compute plane.


## Included runner

The repository now includes `backend.py`, a hardened Flask/WebSocket runner that implements the `POST /api/bots/action` contract used by `lib/vps.ts`.

It includes API-key authentication, safe dashboard routing, duplicate-start protection, Gateway resume/reconnect handling, real heartbeat latency, SSE events, command matching, mention protection, JSON persistence, and automatic restart of persisted bots.

### Install on an Ubuntu VPS

From the checked-out BotVault repository, run:

```bash
git pull
sudo bash vps-runner/install.sh
```

The installer creates a dedicated `botvault` Linux user, a Python virtual environment, a systemd service, a private API key, and a data directory at `/var/lib/botvault`. It preserves an existing runner configuration and bot data. The service binds to `127.0.0.1:8080` only; it does not open a public port.

Check it with:

```bash
sudo systemctl status botvault-runner
curl http://127.0.0.1:8080/api/health
sudo journalctl -u botvault-runner -f
```

### Connect it securely to the website

1. In Cloudflare Zero Trust, create a Tunnel from this VPS and add a public hostname such as `runner.your-domain.example` that forwards to `http://localhost:8080`. Keep port 8080 closed to direct public traffic.
2. Set the website's **server-side** environment variable `VPS_API_URL` to the HTTPS hostname, for example `https://runner.your-domain.example`.
3. On the VPS, display the generated key locally with `sudo awk -F= '/^VPS_API_KEY=/{print $2}' /etc/botvault/runner.env`. Add that value to the website's server-side secret named `VPS_API_KEY`. Never use a `NEXT_PUBLIC_` variable, commit the key, or send it in chat.
4. Redeploy/restart the web application so it loads the new environment variables.

The runner key is separate from the Enzonic Reseller API. This setup uses your own VPS runner and does not require a reseller API key.

### Security and current capabilities

The installer runs one Gunicorn worker because bot state is held in memory, stores runner configuration under `/etc/botvault`, stores bot state under `/var/lib/botvault`, and does not expose the runner port directly. Put HTTPS access through Cloudflare Tunnel.

**Important:** the current runner stores Discord bot tokens in a local JSON file with owner-only file permissions; the values are not encrypted at rest. Back up that file securely and do not grant other VPS users access. A production multi-customer service should move tokens into encrypted secret storage.

The current runner connects Discord bot accounts and supports its existing configured-command features. It does **not** yet execute arbitrary customer-uploaded Node.js or Python projects in isolated containers. Do not advertise uploaded-code hosting as available until that separate sandboxed runtime is implemented and tested.

**Important:** this simple runner persists Discord tokens in the local JSON state file so bots can reconnect after a runner restart. The file is Git-ignored, but it is plaintext and must be protected with normal server filesystem permissions. For a higher-security production deployment, replace the JSON token store with encrypted secret storage.

The existing BotVault Next.js dashboard remains the control plane; this runner is the compute-side service.


## Console events

The runner keeps a bounded in-memory history of the latest 500 lifecycle events per bot. Authenticated `GET /api/bots/<bot_id>/logs?limit=100` returns up to 200 recent entries. The BotVault web API checks bot ownership before proxying this endpoint to the dashboard.

Current events cover start requests, Discord Gateway readiness/resume, reconnect warnings, connection failures, and process stops. They deliberately exclude Discord message content and credentials. Logs are in memory and reset when the runner restarts; they are not arbitrary project stdout/stderr because uploaded project execution is not implemented yet.

The bot dashboard refreshes status and recent logs periodically. A live per-container console requires the future isolated project-worker runtime.


## Host metrics

Authenticated `GET /api/node/stats` returns Linux host CPU, memory, and disk usage. CPU usage is sampled over a short interval; memory is read from `/proc/meminfo`; disk capacity is measured for the configured bot data path. These are node-wide measurements and must not be presented as per-bot/container resource usage. The endpoint reports unavailable values as `null` when the operating-system counters cannot be read.
