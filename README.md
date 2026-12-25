# Surbhi Manocha, Psychologist in Meerut

Website, booking calendar and admin panel. Next.js, TypeScript and Postgres.

| Address | What it is |
|---|---|
| `/` | Public site: 11 services, 75 districts and 25 towns of Uttar Pradesh, blog, news, Hindi page |
| `/book` | Booking calendar |
| `/admin` | Dashboard, leads, calendar, posts, photos, settings |

## Run it on your computer

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

The site works without a database: forms then ask visitors to call or WhatsApp. Tables, statuses and the launch articles are created on the first request once `DATABASE_URL` is set.

## Put it live on Vercel

1. Import this repository at vercel.com/new.
2. In the project, open Storage, add Neon Postgres. This sets `DATABASE_URL`.
3. Add `ADMIN_PASSWORD`, `SESSION_SECRET` and `NEXT_PUBLIC_SITE_URL`. See `.env.example`.
4. Deploy, then connect the domain.
5. For lead emails, verify the domain at resend.com, add `RESEND_API_KEY` and `EMAIL_FROM`, set the address in Admin > Settings, and press "Send a test email".

Preview deployments block all crawlers. Keep them on a separate database, or bookings made there will reach the real calendar.

## After launch, for search

1. Google Search Console: add the domain, paste the code in Admin > Settings, submit `/sitemap.xml`.
2. Bing Webmaster Tools: the same. ChatGPT search and Copilot use Bing's index. Set `INDEXNOW_KEY` so new posts reach Bing at once.
3. Google Business Profile: set the website link to `https://surbhimanocha.com/?utm_source=gbp`. The dashboard then shows those visits on their own line. Name, address and phone must match the site exactly.
4. Ask real clients who are comfortable with it for Google reviews. For "near me" searches this matters more than anything on the site.
5. When Search Console shows the Meerut region pages indexed, turn on every district in Admin > Settings > Search engines.

## Where things are

- `src/content/services.ts`: the text of each service
- `src/content/places/*.ts`: the text of each district and town
- `src/lib/defaults.ts`: launch values. Admin > Settings overrides them.
- `src/lib/slots.ts`: which times can be booked
- `next.config.ts`: redirects from the old website

After editing page text in code, update the date in `src/app/sitemap.ts`.

## Checks

```bash
npm run typecheck
npm run build && npm start
npm run content:check   # in a second terminal
```

The last one crawls the running site: broken links, titles, descriptions, structured data, and how much text any two place pages share.

## Adding online payment later

Leads already store `payment`, `amount` and `payment_ref`. Create the order after `saveLead` in `src/app/api/book/route.ts`, and mark the lead paid from the gateway's signed webhook, never from the browser.
