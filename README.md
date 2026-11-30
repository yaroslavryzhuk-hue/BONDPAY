# BONDPAY SOLUTIONS LTD

Official company website with a wallet application form. The portfolio figures are illustrative; wallet access is subject to onboarding, verification and availability.

## Cloudflare Workers

Connect the repository to Worker bondpay, branch main, no build command, deploy command `npx wrangler deploy`. The configuration serves public assets and routes /api/application to src/worker.js.

## Enable application email delivery

1. In Resend, verify a sending domain or subdomain and create a sending API key.
2. In Cloudflare Workers & Pages → bondpay → Settings → Variables and Secrets add RESEND_API_KEY as a Secret and RESEND_FROM as a variable (a sender address on your verified domain, e.g. Bondpay <applications@your-verified-domain>).
3. Deploy and submit a test application using your own contact details. Confirm arrival at BONDPAY_SOLUTIONS@proton.me.

The destination is fixed in server code. The API validates name/email, checks origin, limits request size and rate, and reports success only when the email provider accepts the message. No passwords or wallet keys are collected. The provider must be configured before submissions work. The privacy notice should be reviewed against actual company data handling before launch.

Company: BONDPAY SOLUTIONS LTD, BC1617190, 2135 Allison Road, Vancouver, BC V6T 1T5, Canada.
