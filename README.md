# Sai Samay portfolio

A React and Vite portfolio deployed on Vercel. The production build emits an HTML entry for each route so bookmarks and refreshes work and shared links have page-specific metadata. Edit site metadata in `src/site.js`.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
```

## Contact delivery

Without a configured sender, the Contact page opens a prefilled draft in the visitor's email app. The visitor sends the draft from there. The direct email address works independently of the form.

To enable direct form delivery, verify a sender domain in [Resend](https://resend.com/docs/dashboard/domains/introduction) and add these server-side environment variables to the Vercel project:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Sending key for the verified Resend domain |
| `CONTACT_FROM` | Sender on that domain, such as `Portfolio <portfolio@mail.saisamay.me>` |
| `CONTACT_TO` | The inbox that should receive portfolio messages |

Keep the API key in Vercel environment settings. Redeploy after adding the variables. A visit to `/api/contact` should then return `{"available":true}`. Send a test enquiry from Contact and confirm it reaches the inbox and replies go to the visitor. Vite's local dev server uses the draft flow. To exercise the real endpoint locally, use `vercel dev` with suitable environment variables.

## Adding work

Projects and Publications have intentional holding states in `src/pages/Work.jsx`. Replace them with your project write-ups, live demos, and publications when those entries are ready.
