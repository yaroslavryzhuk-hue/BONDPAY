# BONDPAY SOLUTIONS LTD

English-language one-page digital asset wallet presentation site. Pastel pink and blue visual identity, responsive layout, original SVG brand mark, interactive illustrative portfolio, animated graphics, FAQ, and company information.

## Local preview

Run `python3 -m http.server 8080 --directory public`, then open http://localhost:8080.

## Deploy to Cloudflare Workers

Connect this repository to a new Worker named `bondpay`. Production branch: main. Root directory: repository root. Build command: none. Deploy command: `npx wrangler deploy`. The included wrangler.jsonc points to the public directory. No environment variables are required. After deployment, add the verified custom domain via the Worker's Domains settings; Cloudflare creates its DNS records.

Alternatively, Cloudflare Pages: framework None, no build command, output directory `public`.

## Production boundaries

This is an informational website and not an operational wallet. All sample balances and charts are fictional. No backend, account registration, real transactions, private keys or deposit addresses are included. Confirm actual services, regulatory status, support contact, assets, fees, legal terms and privacy disclosures before connecting a live platform.

Company information supplied by the project owner: BONDPAY SOLUTIONS LTD, BC1617190, 2135 Allison Road, Vancouver, BC V6T 1T5, Canada.
