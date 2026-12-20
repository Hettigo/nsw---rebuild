# Neurasense launch

The static preview runs with `python3 dev.py`. It forwards contact submissions to the live service. Publishing the static folder alone would omit the contact API, research library and legal pages.

## Prepare the combined site

Use Node 22 and the existing Neurasense Next.js repository. Run these commands from the studio repository. The output directory must be new and outside both source trees.

```sh
node scripts/stage-site.mjs "/path/to/existing-neurasense" ../neurasense-release
cd ../neurasense-release
npm ci
npm run build
npm start
```

The script copies the existing app and serves the new studio at the root. It keeps the existing research, legal, NSQR and Vault routes, robots file, sitemap and contact API. Only the embedded coLab document allows same-origin framing. Regenerate the output from the current sources after changes. Deploy the combined Next.js project at www.neurasense.io.

## Before publishing

- Configure the deployment environment with either `CONTACT_WEBHOOK_URL` or both `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`. Set `CONTACT_TO_EMAIL` to select the recipient. The script does not copy environment files.
- Send an approved test message on staging and confirm that it arrives at the intended destination. Without a channel the combined app returns HTTP 503 and the form keeps the message.
- Check the coLab section links and the contact form with the keyboard open on a physical iPhone and Android phone. Check the short landscape view and return to portrait.
- Confirm the public hostname matches the canonical and social image URLs in `index.html`.
