# Portfolio website

Personal site of Shailesh Adhikari, built with Astro. Needs Node 22.23.4 or newer.

```
npm install
npm run dev          # local server at http://localhost:4321
npm run check        # type and content checks
npm run build        # static site in dist/
npm run resume:pdf   # build, then regenerate the resume PDF (needs Google Chrome)
```

## Editing

- Roles, skills, education, links: `src/data/profile.ts`
- Case studies: `src/content/work/*.md`
- Colors and type: `src/styles/global.css`, explained in `docs/DESIGN.md`
- Photos: put originals in `src/assets/`, set the crop in `scripts/crop-portraits.mjs`, run it with `node`, then list the result in `src/components/Portraits.astro`

Run `npm run resume:pdf` after changing profile or case study text, so the generated PDF at `/files/Resume_shailesh.pdf` matches the site. The Resume buttons link to a separate PDF on Google Drive, set as `person.resume` in `src/data/profile.ts`.

## Deploying

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

One-time setup:

1. Settings > Pages: set the source to GitHub Actions, then the custom domain to `shaileshadhikari.com.np`.
2. Cloudflare DNS: A records for `@` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`; CNAME for `www` to `shaileshadhikari.github.io`. Keep them "Proxied", because Cloudflare provides the HTTPS certificate.
3. Cloudflare settings:
   - SSL/TLS encryption mode: Full. Don't use Full (strict) unless GitHub has issued its own certificate for the domain, or the site stops loading.
   - Always Use HTTPS: on. GitHub's "Enforce HTTPS" isn't needed.
   - Email Address Obfuscation: off. It rewrites the email links, which then don't work without JavaScript.

The domain is also set in `astro.config.mjs` and `public/CNAME`.
