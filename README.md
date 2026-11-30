# English Lounge

## Update the events calendar

Edit [`src/data/events.json`](src/data/events.json) in GitHub or your editor. Add confirmed one-off listings to `events` and confirmed weekly schedules to `regularSeries`. Keep completed listings and series in the file so they remain in the archive. Changes publish through the existing GitHub Pages workflow when merged into `main`.

### One-off event

This is a format example only. Replace all example values with confirmed details.

```json
{
  "id": "example-themed-session",
  "category": "themed",
  "title": "Example themed session",
  "date": "2030-01-12",
  "startTime": "19:00",
  "endTime": "21:00",
  "location": "Confirmed venue and address",
  "description": "A short description of what to expect.",
  "detailsUrl": "https://example.com/event"
}
```

- Use a unique lowercase `id` with letters, numbers, and single hyphens. Keep it stable when editing an event.
- Use `regular`, `themed`, `monthly`, or `special` for the category. Monthly parties and special events qualify for the spotlight by default. Set `"major": false` to exclude one, or `"major": true` to include a themed event.
- Enter dates as `YYYY-MM-DD` and times as `HH:mm` in Dalian local time. An end time earlier than the start time means the event finishes the following day. Events move to the archive at their end time.
- Use a public HTTPS page or the WeChat article permalink for `detailsUrl`. Add an optional `registrationUrl` for open registration. Statuses and archived listings link to event details.
- Optional fields include `price` (for example `"Free"`), `status` (`sold-out`, `cancelled`, or `coming-soon`), and `image` with `src` and `alt`. Use a public HTTPS image or put it in `public/assets/images/` and use a path like `assets/images/cover.jpg` without a leading slash.

### Weekly regular sessions

A series generates one session every seven days from `firstDate` through `lastDate`, inclusive. Set `lastDate` to the end of the confirmed run. Use the original occurrence date as the override key. An override can change details or reschedule the occurrence with `date`. Set it to `null` to skip that date entirely.

```json
{
  "id": "example-regular-series",
  "title": "Example weekly session",
  "firstDate": "2030-01-03",
  "lastDate": "2030-01-31",
  "startTime": "19:00",
  "endTime": "21:00",
  "location": "Confirmed venue and address",
  "description": "A short description of the weekly session.",
  "detailsUrl": "https://example.com/weekly-sessions",
  "overrides": {
    "2030-01-10": { "status": "cancelled" },
    "2030-01-17": { "date": "2030-01-18", "location": "Alternate venue" },
    "2030-01-24": null
  }
}
```

When the regular venue, time, or details link changes permanently, end the old series on its last confirmed date and add a new series with a new ID. This preserves the historical listings.

### WeChat integration

GitHub Pages serves static files. An authorized WeChat Official Account integration would need a server-side job with the appropriate API permissions, private credential storage, and allowlisted egress. That job could export public data for the Pages build. The current workflow uses a standard GitHub-hosted runner, which GitHub recommends against using for IP allowlists. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Tencent Cloud Official Account API guide](https://cloud.tencent.com/document/product/1301/126229) · [GitHub-hosted runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)

The account's API permissions and coverage of its existing articles could not be verified. Even with article access, a reliable import would require a structured editorial format or a review step for dates, venues, prices, and registration links. The calendar uses the JSON file and supports linking directly to confirmed WeChat articles.

## Update Highlights

Highlights uses the same calendar as Events. It automatically picks the next major event and the two most recent completed major events. Edit [`src/data/highlights.json`](src/data/highlights.json) to add editorial content or pin particular events using their calendar IDs. Cancelled events and IDs that no longer fit the relevant section are skipped, and automatic picks fill any remaining slots.

This example shows the available fields. Use real calendar IDs and confirmed event content when editing.

```json
{
  "comingUpId": null,
  "recentIds": [],
  "features": {
    "example-event-id": {
      "intro": "A short editorial introduction used while the event is upcoming.",
      "upcomingImage": { "src": "assets/images/event-cover.webp", "alt": "Describe the event cover" },
      "recap": "A brief account of what happened at the event.",
      "photo": { "src": "assets/images/event-photo.webp", "alt": "Describe the event photo" },
      "video": {
        "src": "assets/videos/event-recap.mp4",
        "poster": "assets/images/event-video-poster.webp",
        "captions": "assets/videos/event-recap.en.vtt"
      }
    }
  }
}
```

- Set `comingUpId` to an eligible upcoming event ID, or leave it `null` for automatic selection. Add up to two completed major event IDs to `recentIds` in display order, or leave it empty for automatic selection.
- Add the optional `attendance` field as a confirmed whole-number headcount. Omit it if the count is unavailable.
- Use approved media. Store optimized WebP photos and web-ready MP4 or WebM clips under `public/assets/`, or use direct public HTTPS URLs. For local files, use paths without the leading slash. Use English WebVTT captions for clips with speech.
- Upcoming events can use the calendar description and image. Recaps display placeholders for missing photos, text, or video.
