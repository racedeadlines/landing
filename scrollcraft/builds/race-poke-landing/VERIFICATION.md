# Race Poke landing-page verification

Verified August 24, 2026

## Result

The final page passes the Scroll Craft desktop, phone, and reduced-motion runs.

| Run | Viewport | Page length | Frames | Dead scroll | Console errors | Failed requests |
| --- | --- | ---: | ---: | --- | ---: | ---: |
| Desktop | 1440 × 900 | 9.4 viewport heights | 32 | None | 0 | 0 |
| Mobile | 390 × 844 | 9.8 viewport heights | 32 | None | 0 | 0 |
| Reduced motion | 1440 × 900 | 8.4 viewport heights | 32 | None | 0 | 0 |

All sampled states settled before capture. The act sequence is:

```text
flow → flow → pan → flow → flow → flow
```

The entry chapter owns 3.6 viewport heights and remains the page peak.

## Automated QA

`verify.mjs` passed 77 of 77 checks:

- every public route returned 200;
- one `h1` per route;
- no duplicate IDs;
- all images have `alt` attributes and load;
- all links have accessible names;
- no horizontal document overflow;
- no console errors or failed requests;
- exact planned Scroll Craft act sequence;
- three folio links mapped to three chapters;
- horizontal travel exists in the entry rail;
- keyboard focus reaches every visible landing-page link;
- desktop and mobile folio state changes match the reading position;
- reduced motion replaces horizontal panning with a normal two-column document grid;
- legal, privacy, support, download, guidelines, and deletion pages keep their conventional document layout.

Run the QA again from a directory with `playwright-core` installed:

```sh
node /absolute/path/to/verify.mjs http://localhost:4500
```

## Visual review

### Intended curve

```text
recognition → control → relief → connection → trust → readiness
```

### First cold pass

The first capture felt interrupted: the Follow and Friends copy remained invisible because the stagger parents were not registered as `data-sc-in` elements. The margin folio also lost contrast over the dark close.

### Correction

- Registered every stagger parent with the engine.
- Reworked the folio marker and label grid so they align in DOM and visual order.
- Added the dark folio plate during the entry and close chapters.
- Replaced the meta line “No inflated claims” with the useful boundary “A reminder is not an entry.”

### Final cold pass

The final sequence reads as intended:

- the title names the job immediately;
- the real Discover screen supports the Follow chapter;
- the horizontal rail creates one clear peak and ends on the official-site boundary;
- the Friends and Alerts screens create the connection beat without claiming public visibility;
- the ruled facts section states product limits before the CTA;
- the close holds on one next action.

No sampled viewport is visually empty. Intermediate pan frames intentionally show panels entering and leaving, while each panel has a fully readable resting interval.

## Product-claim review

The landing copy was checked against current product and store behavior.

It says Race Poke:

- tracks race and registration dates available to the app;
- lets a user choose push reminders;
- links to the organizer's official race website;
- shows accepted friends' interest and racing activity;
- supports likes, comments, and mentions shown in the product.

It explicitly says Race Poke does not:

- enter a lottery for the user;
- guarantee a spot;
- guarantee reminder delivery;
- replace the organizer's latest information.

## Engine integrity

`scrollcraft.css` and `scrollcraft.js` are byte-for-byte copies of the supplied Scroll Craft engine. Page-specific behavior is isolated in `styles.css` and `site.js`.

## Proof

- `scrollcraft/lab/final-desktop/contact-sheet.png`
- `scrollcraft/lab/mobile/contact-sheet.png`
- `scrollcraft/lab/reduced/contact-sheet.png`
- the adjacent `report.json` in each directory

The supplied verification harness could not generate its own contact sheet because the machine has a stripped `ffmpeg` build without the required scale/tile filters. The page contains no video, so this does not affect playback or asset verification. Browser-generated contact sheets are included instead.

Playwright was installed in a temporary verification directory only. No runtime package or website dependency was added.
