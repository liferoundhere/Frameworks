# Deploying ROCKETS Studio (Hostinger VPS & Synology NAS)

ROCKETS Studio is packaged as a standalone Next.js Docker container so you never have to install `node_modules` on Google Drive or build Node.js projects on a low-power NAS.

---

## Option 1: Hostinger VPS (Recommended)

### Method A — Hostinger hPanel Docker Manager / Coolify / Dokploy (GitHub Connect)
1. Push this repo (`https://github.com/liferoundhere/Frameworks`) to `main`.
2. In **Hostinger hPanel → VPS → Docker Manager** (or **Coolify** / **Dokploy**):
   - Create a new project from GitHub repository: `liferoundhere/Frameworks`
   - **Compose file path:** `rockets/app/docker-compose.yml` *(or Dockerfile build context `rockets/app`)*
   - **Port:** `3000`
   - **Healthcheck path:** `/api/health`
   - Map your domain (e.g., `rockets.yourdomain.com`) with automatic HTTPS.
3. Click **Deploy**. Every future push to `main` can auto-redeploy.

### Method B — Hostinger VPS over SSH (`docker compose`)
SSH into your Hostinger VPS and run:

```bash
# 1. Clone the repository to native Linux storage
git clone https://github.com/liferoundhere/Frameworks.git ~/frameworks
cd ~/frameworks/rockets/app

# 2. Copy environment file (Phase 2 AI keys stay optional in Phase 1)
cp .env.example .env

# 3. Build and start the container
docker compose up -d --build

# 4. Verify health
curl http://127.0.0.1:3000/api/health
```

**To update later:**
```bash
cd ~/frameworks && git pull && cd rockets/app && docker compose up -d --build
```

**Optional automatic HTTPS with Caddy on your VPS:**
```caddyfile
rockets.yourdomain.com {
    reverse_proxy 127.0.0.1:3000
}
```

---

## Option 2: Synology NAS (Container Manager)

GitHub Actions automatically builds a multi-arch (`linux/amd64` + `linux/arm64`) Docker image to GitHub Container Registry (`ghcr.io/liferoundhere/rockets-studio:latest`) on every push to `main`.

> **Tip:** If your GitHub repository is public, make sure the `rockets-studio` package visibility under your GitHub profile → **Packages** is set to **Public** (or authenticate Synology Registry with a GitHub PAT with `read:packages`).

### Method A — Container Manager GUI (No SSH Needed)
1. Open **DSM → Container Manager → Project → Create**.
2. Name the project `rockets-studio` and select a folder (e.g., `/docker/rockets-studio`).
3. Choose **Create docker-compose.yml** and paste the contents of [`../app/docker-compose.synology.yml`](../app/docker-compose.synology.yml).
4. Click **Next → Done**. Container Manager pulls the prebuilt image and launches it on port `3080`.
5. Open `http://<your-synology-ip>:3080` (or expose it over HTTPS via **DSM Control Panel → Login Portal → Advanced → Reverse Proxy** or **Tailscale**).

### Method B — Synology over SSH
```bash
mkdir -p /volume1/docker/rockets-studio
cd /volume1/docker/rockets-studio
# Copy docker-compose.synology.yml here as docker-compose.yml, then:
sudo docker compose pull && sudo docker compose up -d
```

---

## Environment Variables (Ready for Phase 2)

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `ROCKETS_PORT` | `3000` | Host port mapped to container port `3000` |
| `ROCKETS_IMAGE` | `ghcr.io/liferoundhere/rockets-studio:latest` | Prebuilt multi-arch image |
| `ROCKETS_AI_PROVIDER` | `gemini` | Phase 2 default provider (`gemini`, `openai`, `anthropic`) |
| `GEMINI_API_KEY` | *(empty)* | Phase 2 server-side Gemini API key (optional; BYOK supported) |
| `OPENAI_API_KEY` | *(empty)* | Phase 2 optional OpenAI key |
| `ANTHROPIC_API_KEY` | *(empty)* | Phase 2 optional Anthropic key |
