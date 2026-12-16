# Dokploy setup (multi-site deploy panel)

Replaces `deploy/` (Nginx + systemd). Use one or the other, not both: they fight over ports 80/443.

## 1. Server (read-only checks first)
```bash
free -h; df -h /; ss -tlnp; docker -v
```
Need ports 80, 443, 3000 free and >= 2 GB RAM. Take a Hostinger snapshot first.

## 2. Install Dokploy
Read the script before running it: https://dokploy.com/install.sh
```bash
curl -sSL https://dokploy.com/install.sh | sh
```
Open `http://SERVER_IP:3000`, create the admin, enable 2FA, set the panel domain
(e.g. `panel.universalholdingspk.com`) with Let's Encrypt, then close port 3000.

## 3. Registry access (image is private by default)
GitHub -> Settings -> Developer settings -> fine-grained/classic token with `read:packages`.
Dokploy -> Settings -> Registry -> add `ghcr.io`, your GitHub username, that token.

## 4. Add this site
Dokploy -> Projects -> Create -> Application -> Source: **Docker**
- Image: `ghcr.io/<owner>/<repo>:latest`
- Domains: `universalholdingspk.com`, `www.universalholdingspk.com`, container port `3000`, HTTPS on
- Deploy. Then Settings -> Webhook: copy the URL.

## 5. Auto-deploy on push
Add the webhook URL as GitHub secret `DOKPLOY_WEBHOOK`. The image workflow can then `curl -X POST` it
after the push (add as a last step once the first manual deploy works).

## 6. More sites
Projects -> Create -> same steps with that site's image or repo.

## 7. Cutover
Test on a temporary domain first. Then DNS: A `@` -> SERVER_IP, CNAME `www` -> `universalholdingspk.com`.
Rollback: Dokploy -> Deployments -> redeploy an older one, or restore the Vercel DNS values
(`76.76.21.21` / `dc751281489ba16d.vercel-dns-017.com`).
