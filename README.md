# 최종섭 · FPGA / SoC Portfolio (JCS2)

Static site (HTML / CSS / JS). No build step and no dependencies.

Live: https://hyuna0509.github.io/JCS2/

## Local preview

```bash
./scripts/serve.sh        # http://localhost:8800
```

## Deploy

### 1. GitHub Pages (current)
Pushing to the `main` branch deploys automatically.
```bash
./scripts/deploy.sh "변경 내용"
```

### 2. Your own server (Nginx / Apache / any host)
```bash
./scripts/package.sh      # creates dist/jcs2-site.zip
scp dist/jcs2-site.zip user@server:/tmp/
ssh user@server 'sudo unzip -o /tmp/jcs2-site.zip -d /var/www/jcs2'
```
Nginx example:
```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /var/www/jcs2;
  index index.html;
  location / { try_files $uri $uri/ =404; }
}
```

### 3. Netlify / Vercel / Cloudflare Pages
Upload the repository or the zip. Leave the build command empty and set the output directory to the root (`/`).

## Structure
- `index.html` home (3×3 project cards)
- `about.html` profile, certificates, training
- `rp-wqc.html`, `uav-sjs.html`, `block3-trb-sc.html`, `mojave-stol.html`, `notes.html` project pages
- `concept-*.html` concept studies (가상 예시)
- `style.css`, `site.js`, `assets/`
