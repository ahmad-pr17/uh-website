# Deploying to the Hostinger VPS

Site folder on the server: `/var/www/html/universalholdingspk.com`
Every `YOUR_...` value is a placeholder: fill it in locally, never commit it.

## How it works (and why it is light on the server)

- The site is **built on GitHub (Linux)**, never on the VPS. The server only unpacks and runs it.
- It runs as one small service on `127.0.0.1:3100`: not reachable from the internet, capped at 60% of one CPU and 600 MB RAM.
- Nginx serves the built assets straight from disk and **caches** resized images and the 360 tour tiles, so Node and the CPU are rarely touched.
- Each deploy goes into its own folder (`releases/<time>`). If the new one doesn't answer, the script **switches back automatically**. The last 3 releases are kept for manual rollback.

```
/var/www/html/universalholdingspk.com/
  current  ->  releases/20261214-101500     (symlink, switched atomically)
  releases/  (last 3)
  incoming/  (uploaded archive, removed after unpacking)
```

## Before you touch the server

1. **Take a Hostinger snapshot** (hPanel -> VPS -> Snapshots). It is your undo button for everything below.
2. Make sure you can log in **with an SSH key** (not just a password) as a normal user, not root.
3. Write down your current DNS values so you can roll back (see Cutover).

## Step 1: look around first (read-only, changes nothing)

Run these on the server and keep the output. They tell us what else is running so we don't collide with it.

```bash
cat /etc/os-release | head -3
node -v; nginx -v; apachectl -v 2>/dev/null; which litespeed lswsctrl 2>/dev/null
sudo ss -tlnp            # what already listens on which ports (we need 3100 free)
free -h; df -h /home; nproc
ls -la /home
systemctl list-units --type=service --state=running | head -40
```

**Panels:** a path like `/var/www/html/universalholdingspk.com` is typical of CyberPanel (OpenLiteSpeed) and similar panels. If a panel owns ports 80/443, do **not** install a second web server beside it. Skip `nginx-*.conf` and instead create the site in the panel and add a proxy to `http://127.0.0.1:3100` (the cache and `/vtour/` rules can be translated). Tell me which panel it is and I'll adapt the config.

## Step 2: one-time server setup

Replace `YOUR_SITE_USER` with the user that owns `/var/www/html/universalholdingspk.com`.

```bash
# Node 22 (skip if `node -v` already shows 20+). Use your distro's official method.
sudo mkdir -p /var/www/html/universalholdingspk.com/{releases,incoming}
sudo chown -R YOUR_SITE_USER: /var/www/html/universalholdingspk.com

# the service, with CPU/memory limits
sudo cp uh-website.service /etc/systemd/system/uh-website.service   # edit YOUR_SITE_USER first
sudo systemctl daemon-reload
sudo systemctl enable uh-website          # it starts on the first deploy

# allow the deploy user to restart ONLY this service
sudo visudo -f /etc/sudoers.d/uh-website  # paste the line from sudoers-uh-website
```

Plain Nginx only (see Panels above):

```bash
sudo cp nginx-cache.conf /etc/nginx/conf.d/uh-website-cache.conf
sudo cp nginx-site.conf  /etc/nginx/sites-available/universalholdingspk.com
sudo ln -s /etc/nginx/sites-available/universalholdingspk.com /etc/nginx/sites-enabled/
sudo nginx -t            # must say "syntax is ok" BEFORE any reload
```

Firewall: only open 80/443 (and your SSH port) and only if nothing else manages it. Check `sudo ufw status` first; never enable a firewall without confirming your SSH port is allowed.

## Step 3: first deploy

1. GitHub -> **Actions** -> latest "Build for VPS" run -> **Artifacts** -> download `uh-website-linux`, unzip it to get `uh-website-linux.tar.gz`.
2. On your PC:
   ```bash
   cd deploy
   cp config.env.example config.env    # fill in the YOUR_... values
   ./deploy.sh path/to/uh-website-linux.tar.gz
   ```
   It uploads, unpacks at low priority, switches over, and checks the site answers.

Updating later is the same two steps. To undo a bad release: `./deploy.sh --rollback`.

## Step 4: test BEFORE changing DNS

Vercel keeps serving the real domain meanwhile, so nothing is at risk.

```bash
# from your PC: pretend the domain points at the VPS
curl -sI --resolve www.universalholdingspk.com:80:YOUR_SERVER_IP http://www.universalholdingspk.com/ | head -3
```

Or add `YOUR_SERVER_IP www.universalholdingspk.com universalholdingspk.com` to your PC's hosts file, open the site in a browser, then remove the line. Check: home page, Maps (plot search), the virtual tour, the project page, images.

## Step 5: SSL certificate without downtime

Get the certificate **before** switching DNS using a DNS challenge, so there is no gap without HTTPS:

```bash
sudo certbot certonly --manual --preferred-challenges dns -d universalholdingspk.com -d www.universalholdingspk.com
```

Certbot asks you to add a TXT record in Hostinger DNS. Manual certificates don't auto-renew, so after cutover re-issue with `sudo certbot --nginx` (or your panel's SSL tool) so renewal is automatic.

## Step 6: cutover (reversible)

Current records, for rollback:

| Type | Name | Now (Vercel) |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `dc751281489ba16d.vercel-dns-017.com` |

Switch to: A `@` -> `YOUR_SERVER_IP`, and CNAME `www` -> `universalholdingspk.com`. TTL is already 300 s, so it takes effect in minutes. **To roll back, put the Vercel values back.** Leave the site on Vercel for a few days before removing it.

## Day-to-day

```bash
systemctl status uh-website
journalctl -u uh-website -n 50          # app logs
systemctl show uh-website -p MemoryCurrent   # how much RAM it uses
```
