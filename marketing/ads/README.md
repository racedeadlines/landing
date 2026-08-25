# Race Poke ad assets

## Ready-to-use exports

The `exports` directory contains seven PNG files:

- three 1080 × 1350 feed ads;
- one 1080 × 1920 story ad;
- one 1200 × 1200 app-campaign asset;
- one 1200 × 628 app-campaign asset;
- one 1200 × 1500 app-campaign asset.

The three app-campaign assets contain only the Race Poke brand lockup plus real product UI and photography. Platform text should come from `../AD_LIBRARY.md`.

## Source files

- `creative-board.html` defines the seven layouts.
- `creative.css` contains the deterministic typography and composition.
- `export.mjs` screenshots each layout at its declared pixel size.
- `source/runner-planning.png` is an original AI-generated campaign photograph.
- `source/friends-post-run.png` is an original AI-generated campaign photograph.
- Product screens come from `../../assets/screenshots`.

The generated photographs contain no logos, race trademarks, readable phone UI, or claims. The final copy and real product screens are applied in HTML so they stay exact.

## Generation mode and prompts

Mode: generation, not image editing.

### Runner planning

> Create a premium photorealistic editorial advertising photograph for a mobile app campaign, portrait 4:5 composition. Subject: an everyday adult distance runner in their early 30s at a modest apartment kitchen table before sunrise, wearing simple running clothes, calmly planning an upcoming race. One hand rests near a blank-screen smartphone and a paper calendar with only abstract marks, while running shoes sit beside the chair. The mood is practical anticipation and quiet focus, not triumph. Natural cool dawn window light with a small warm lamp, subtle film grain, believable lived-in details, diverse and inclusive casting, documentary photography, restrained deep green and cream color palette. Leave generous clean negative space in the upper left and along the left third for ad typography. Keep the person and phone mostly on the right half. No visible brand logos, no readable text, no race trademarks, no medals, no finish line, no exaggerated athletic physique, no floating UI, no watermark, no typography. Final image should look like a real campaign photograph, not a 3D render or stock-photo cliché.

### Friends after a run

> Create a premium photorealistic editorial advertising photograph for a mobile app campaign, portrait 4:5 composition. Subject: three adult recreational runners in their late 20s to early 40s after an ordinary weekend training run in a city park, standing together and naturally looking at one runner's blank-screen smartphone as they compare upcoming race plans. They look like real friends, slightly tired and relaxed, with varied body types and visibly diverse backgrounds. The interaction is warm and understated, not cheering or posing. Early morning overcast light, documentary photography, subtle film grain, believable running clothes without logos, restrained deep green, gray, and cream palette. Place the group mainly in the lower right and center. Leave generous quiet negative space across the upper left and left third for ad typography. No readable phone UI, no brand logos, no race trademarks, no bibs, no medals, no finish arch, no exaggerated celebration, no floating graphics, no watermark, no typography. Final image should feel candid, useful, and human rather than glossy stock photography or a 3D render.

## Before publishing

- Replace “Coming soon” only when the store listing is live.
- Use official store badges unmodified if badges are added.
- Confirm every destination.
- Recheck every claim against the current app.
- Do not use named-race logos or photos without permission.
- Assign an expiry date to any future creative with a specific race date.
