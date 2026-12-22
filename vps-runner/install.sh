#!/usr/bin/env bash
set -Eeuo pipefail

# BotVault VPS runner installer for Ubuntu/Debian.
# Run from the checked-out repository: sudo bash vps-runner/install.sh
#
# This installs the runner as a systemd service on loopback only. Put a
# Cloudflare Tunnel in front of http://127.0.0.1:8080; do not expose 8080
# directly to the public internet.

APP_USER="botvault"
APP_GROUP="botvault"
APP_DIR="/opt/botvault-runner"
DATA_DIR="/var/lib/botvault"
CONFIG_DIR="/etc/botvault"
CONFIG_FILE="${CONFIG_DIR}/runner.env"
SERVICE_FILE="/etc/systemd/system/botvault-runner.service"

log() { printf '\n[BotVault] %s\n' "$*"; }
fail() { printf '\n[BotVault] ERROR: %s\n' "$*" >&2; exit 1; }

[[ "${EUID}" -eq 0 ]] || fail "Run with sudo: sudo bash vps-runner/install.sh"
command -v apt-get >/dev/null 2>&1 || fail "This installer currently supports Ubuntu/Debian (apt)."
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
[[ -f "${SCRIPT_DIR}/backend.py" ]] || fail "backend.py not found. Run this script from your BotVault repository checkout."

log "Installing Python and system dependencies..."
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y python3 python3-venv python3-pip ca-certificates

if ! getent group "${APP_GROUP}" >/dev/null; then
  groupadd --system "${APP_GROUP}"
fi
if ! id "${APP_USER}" >/dev/null 2>&1; then
  useradd --system --gid "${APP_GROUP}" --home-dir "${DATA_DIR}" --shell /usr/sbin/nologin "${APP_USER}"
fi

log "Preparing runner files (existing bot data is not changed)..."
install -d -o root -g root -m 0755 "${APP_DIR}"
install -o root -g root -m 0644 "${SCRIPT_DIR}/backend.py" "${APP_DIR}/backend.py"
install -o root -g root -m 0644 "${SCRIPT_DIR}/requirements.txt" "${APP_DIR}/requirements.txt"
install -d -o "${APP_USER}" -g "${APP_GROUP}" -m 0700 "${DATA_DIR}"
install -d -o root -g "${APP_GROUP}" -m 0750 "${CONFIG_DIR}"

log "Creating Python virtual environment..."
python3 -m venv "${APP_DIR}/.venv"
"${APP_DIR}/.venv/bin/python" -m pip install --upgrade pip
"${APP_DIR}/.venv/bin/pip" install --requirement "${APP_DIR}/requirements.txt"

if [[ ! -f "${CONFIG_FILE}" ]]; then
  log "Generating a private runner key..."
  RUNNER_KEY="$(python3 -c 'import secrets; print(secrets.token_urlsafe(48))')"
  umask 027
  {
    printf 'VPS_API_KEY=%s\n' "${RUNNER_KEY}"
    printf 'HOST=127.0.0.1\n'
    printf 'PORT=8080\n'
    printf 'BOT_DATA_FILE=%s/bots.json\n' "${DATA_DIR}"
    printf 'LOG_LEVEL=INFO\n'
  } > "${CONFIG_FILE}"
  chown root:"${APP_GROUP}" "${CONFIG_FILE}"
  chmod 0640 "${CONFIG_FILE}"
else
  log "Keeping existing runner configuration and API key."
  chown root:"${APP_GROUP}" "${CONFIG_FILE}"
  chmod 0640 "${CONFIG_FILE}"
fi

log "Writing systemd service..."
cat > "${SERVICE_FILE}" <<UNIT
[Unit]
Description=BotVault VPS Runner
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=${APP_USER}
Group=${APP_GROUP}
WorkingDirectory=${APP_DIR}
EnvironmentFile=${CONFIG_FILE}
Environment=PYTHONUNBUFFERED=1
Environment=PYTHONDONTWRITEBYTECODE=1
ExecStart=${APP_DIR}/.venv/bin/gunicorn --bind 127.0.0.1:8080 --workers 1 --threads 8 --timeout 120 backend:app
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true
PrivateDevices=true
ProtectSystem=full
ProtectHome=true
ProtectKernelTunables=true
ProtectKernelModules=true
ProtectControlGroups=true
RestrictSUIDSGID=true
LockPersonality=true
ReadWritePaths=${DATA_DIR}
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6

[Install]
WantedBy=multi-user.target
UNIT

chmod 0644 "${SERVICE_FILE}"
systemctl daemon-reload
systemctl enable botvault-runner
systemctl restart botvault-runner

log "Checking service..."
sleep 2
if ! systemctl is-active --quiet botvault-runner; then
  systemctl --no-pager --full status botvault-runner || true
  journalctl -u botvault-runner -n 60 --no-pager || true
  fail "The runner did not start. Check the service logs above."
fi

if command -v curl >/dev/null 2>&1; then
  curl --fail --silent --show-error http://127.0.0.1:8080/api/health || true
  printf '\n'
fi

log "Installation complete."
printf '%s\n' \
  "Service: systemctl status botvault-runner" \
  "Logs:    journalctl -u botvault-runner -f" \
  "Health:  http://127.0.0.1:8080/api/health" \
  "" \
  "Next: create a Cloudflare Tunnel public hostname that forwards to http://127.0.0.1:8080." \
  "Then set VPS_API_URL to that HTTPS hostname in the BotVault web runtime." \
  "Copy the private key from the VPS directly into the web runtime's VPS_API_KEY secret." \
  "Do not send the key in chat or commit it to GitHub."
