# LuneDex accounts

GitHub Pages serves the app. Supabase stores individual saves. The older Worker setup is unused.

Open your profile and choose **Create account**. To bring over existing progress, choose **Copy my browser save** on the device with your collection. Sign in with the same username and password on any other device. You can also import and export JSON under **Save data**. Importing replaces your active save.

Registration is open to anyone with the site URL. There is no email recovery. Use a unique password and keep a backup. Signing out restores the separate browser profile.

## Hosting

The live database has already been set up. For a fresh deployment, run `supabase.sql` in a new Supabase project's SQL editor. Set `server` to the project URL and `publishableKey` to the public sb_publishable_ key in LuneDex/app.js. Never put an admin key or database password in this repository.
