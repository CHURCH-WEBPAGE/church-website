# Foursquare Gospel Church VGC website

The church website ([4sqrvgc.org](https://4sqrvgc.org)), built with Next.js (App
Router), React and Tailwind CSS.

## Getting started

```bash
cp .env.example .env.local   # then fill in GOOGLE_API_KEY
npm install
npm run dev                  # http://localhost:3000
```

| Script              | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Production build                |
| `npm start`         | Serve the production build      |
| `npm run typecheck` | Type-check the project          |
| `npm run format`    | Format everything with Prettier |

## Environment variables

| Name                 | Used by         | Notes                                               |
| -------------------- | --------------- | --------------------------------------------------- |
| `GOOGLE_API_KEY`     | Events, Sermons | Needs Calendar API and YouTube Data API v3 enabled. |
| `GOOGLE_CALENDAR_ID` | Events          | The church's public Google Calendar.                |
| `YOUTUBE_CHANNEL_ID` | Sermons         | The church's YouTube channel.                       |
| `SITE_URL`           | Link previews   | Optional. Defaults to `https://4sqrvgc.org`.        |

These are read on the server only. Events and Sermons refresh at most once an
hour. If the variables are missing, those pages show a friendly fallback message
instead of failing.

## Editing content

Most text lives in plain data files, so routine updates don't need any component
changes:

- `lib/site.ts`: address, phone numbers, email, social links, service times,
  navigation.
- `lib/content/about.ts`: church leadership, the 22 tenets, Foursquare symbols,
  testimonies, giving FAQs.
- `lib/content/ministries.tsx`: every ministry and department page
  (`/ministries/[slug]`), plus the "Other departments" list.
- `lib/content/events.ts`: featured events with flyers (see below).

Images are in `public/images/`. Gallery photos are numbered files in
`public/images/gallery/<folder>/`; the photo count for each page is set in
`lib/content/ministries.tsx`.

## Events

Events come from two places and are merged, soonest first:

1. **Featured events** in `lib/content/events.ts`, for anything with a flyer
   (concerts, special Sundays). Each gets its own page at `/events/<slug>`. Put
   the flyer in `public/images/events/` and copy an existing entry.
2. **Google Calendar** events, which appear automatically.

Upcoming events appear on `/events`, in the homepage events section and in the
banner that slides in at the bottom right of the homepage once a visitor scrolls
past the hero. Visitors can close the banner; it stays closed for the rest of
their visit. Events drop out of all three once they finish.

## Live stream

"Online" in the menu opens the church's YouTube streams page. While the church
is live, the site shows **LIVE · Join Live Stream** in the header, a "Live now"
link in the header's top bar, and a live card in the homepage corner banner. It
treats the church as live when either:

- YouTube shows the channel is streaming (checked once a minute through
  `/api/live`, which reads the channel's public live page; no API quota), or
- a weekly service in `lib/site.ts` or a featured event is under way, from 10
  minutes before its start.

## Link previews

Every page sets its own title, description and preview image (see
`lib/metadata.ts`), so shared links show a card on WhatsApp, Facebook, X and
LinkedIn. Preview images are 1200×630 JPEGs in `public/images/share/`, kept
under ~300 KB because WhatsApp skips larger ones. For a featured event, set
`shareImage` to such a card; without one, its flyer is used. Previews only work
from the live site, since the apps fetch the image from the public address.

## Forms

The contact, volunteer, new member, new convert and prayer request forms submit
to [staticforms.xyz](https://www.staticforms.xyz) and are emailed to the church
office. The access key is in `lib/site.ts`.

## Old URLs

Paths from the previous version of the site (for example `/women-ministry`,
`/prayers`) permanently redirect to their new `/ministries/...` pages. See
`next.config.ts`.
