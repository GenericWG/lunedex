# LuneDex account service

[Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/GenericWG/lunedex/tree/main/accounts)

This optional Worker stores profile saves in a private D1 database. The tracker stays at [GitHub Pages](https://genericwg.github.io/lunedex/LuneDex/). Browser-only use requires no setup.

## First setup for the owner

1. Follow the deploy link and sign in to Cloudflare. Give the new Worker a name such as `lunedex-sync`. If prompted, allow creation of the D1 database bound as `DB` and accept the default deployment command. No build step or secrets are required.
2. Copy the HTTPS address ending in `.workers.dev` from the deployment. In LuneDex, open your avatar → **Connect account server** and paste the address. Use this same endpoint on each device. To set it as the default for all devices, put the public origin in `defaultServer` in `LuneDex/app.js`.
3. Select **Create account**. Choose a username and a unique password of at least 12 characters. Save your password. There is no email or password reset. If the sign-in window stays open, paste the temporary code into the tracker within five minutes.
4. Choose whether to copy your existing browser profile. On other devices select **Sign in** to load the account. Signing out restores the separate guest save.

Account registration is open to anyone using the server. Rate limits apply. Accounts only access their own saves. The owner of the database can read saves. Keep JSON backups private. To move from an existing guest save into a non-empty account, export the guest save first, sign in, back up the account and use Import save to replace it.

## Manual deployment

If the button is unavailable, run `npx wrangler@latest deploy` inside this directory with a Cloudflare account. The Worker creates its tables when first used. Retain the same database binding during future deployments. To move the frontend to another origin, update the `site` and `home` constants in worker.js.
