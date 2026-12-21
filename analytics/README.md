# Run Umami on a Raspberry Pi

Copy the `analytics` directory to a Pi running 64-bit Raspberry Pi OS with Docker Engine, the Compose plugin and OpenSSL. Umami and PostgreSQL use prebuilt ARM64 images. The portfolio can stay on its current host. [Umami installation](https://docs.umami.is/docs/install)

## Start the services on the Pi

From the directory containing `compose.yaml`, generate the credentials once. This creates a private `.env` and protects an existing file from being overwritten.

```sh
(
  set -eC
  umask 077
  db_password=$(openssl rand -hex 32)
  app_secret=$(openssl rand -hex 32)
  two_factor_key=$(openssl rand -hex 32)
  printf 'POSTGRES_PASSWORD=%s\nAPP_SECRET=%s\nTWO_FACTOR_ENCRYPTION_KEY=%s\n' \
    "$db_password" "$app_secret" "$two_factor_key" > .env
)
```

```sh
docker compose up -d --wait
docker compose ps
```

PostgreSQL saves visits in the `umami-db` named volume. Keep a backup of the database and `.env`. To change the local port, set `UMAMI_PORT` in this file and use that port for the tunnel destination and reverse proxy below.

## Open the dashboard

On your workstation, substitute your Pi’s SSH user and hostname, then leave the tunnel open.

```sh
ssh -N -L 3000:127.0.0.1:3000 user@raspberrypi.local
```

Open [the local dashboard](http://localhost:3000), sign in with `admin` / `umami`, and choose a new password when prompted. Under **Websites → Add website**, enter the portfolio’s production hostname. Open the website’s tracking code and copy its website ID. [Umami setup](https://docs.umami.is/docs/add-a-website)

## Give visitors an HTTPS endpoint

Route a public analytics hostname to the Pi through your existing HTTPS proxy or tunnel. Forward `/script.js` and `/api/send` to Umami. The dashboard stays accessible over SSH.

For Caddy running directly on the Pi, point DNS for your chosen hostname at the proxy, make ports 80 and 443 reachable, and add this block to the Caddyfile. Replace the example hostname and reload Caddy.

```caddyfile
analytics.example.com {
  @tracker path /script.js /api/send
  handle @tracker {
    reverse_proxy 127.0.0.1:3000
  }
  handle {
    respond 404
  }
}
```

## Enable tracking in the portfolio

On the machine or CI service that **builds Astro**, set the two public values from the root [environment example](../.env.example). Use the public HTTPS address even when you opened the dashboard through the local tunnel.

```dotenv
PUBLIC_UMAMI_SCRIPT_URL=https://analytics.example.com/script.js
PUBLIC_UMAMI_WEBSITE_ID=your-website-id
```

Run `bun run build` and deploy `dist/`. Visit an article on the canonical hostname configured in `astro.config.mjs`, then check **Realtime** in Umami. The tracker honors Do Not Track and excludes query strings and URL fragments. Development and unconfigured production builds omit the script. [Tracker configuration](https://docs.umami.is/docs/tracker-configuration)
