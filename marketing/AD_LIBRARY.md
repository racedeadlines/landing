# Race Poke ad library

Prepared August 24, 2026

This library separates current prelaunch ads from postlaunch app-install ads. Do not use “Install now” until the relevant store listing is live. Do not use an App Store or Google Play badge until the official artwork and destination are in place.

## 1. Creative guardrails

Every ad should pass these checks:

- It says Race Poke follows or tracks dates available to the app.
- It says or clearly implies that the organizer handles entry.
- It does not promise a spot or reminder delivery.
- It does not claim complete race coverage.
- It does not imply affiliation with a named race.
- It uses real Race Poke screens when UI appears.
- It does not expose a real user's private activity.
- It avoids “never miss,” “secure your spot,” and “all races.”
- It has one main message.
- It still makes sense if the platform crops the image.

## 2. Exported assets

| File | Size | Purpose | Text in image |
| --- | ---: | --- | --- |
| `reminder-feed-1080x1350.png` | 1080 × 1350 | Instagram, Facebook, Reddit feed | Yes |
| `entry-feed-1080x1350.png` | 1080 × 1350 | Instagram, Facebook, Reddit feed | Yes |
| `friends-feed-1080x1350.png` | 1080 × 1350 | Instagram, Facebook, Reddit feed | Yes |
| `entry-story-1080x1920.png` | 1080 × 1920 | Stories and vertical placements | Yes |
| `product-square-1200x1200.png` | 1200 × 1200 | Google App campaign, text supplied separately | Brand only |
| `product-landscape-1200x628.png` | 1200 × 628 | Google App campaign, text supplied separately | Brand only |
| `product-vertical-1200x1500.png` | 1200 × 1500 | Google App campaign, text supplied separately | Brand only |

The source board is `marketing/ads/creative-board.html`. Re-export with:

```sh
node marketing/ads/export.mjs \
  http://localhost:4500/marketing/ads/creative-board.html \
  /absolute/path/to/landing/marketing/ads/exports
```

The export script expects `playwright-core` in the current working directory and an installed Google Chrome. It is build tooling only and is not required by the website.

Google currently recommends 1200 × 1200, 1200 × 628, and 1200 × 1500 for App campaign images, with up to five 30-character headlines and five 90-character descriptions. Google may crop, combine, or omit assets. See [Google App campaign specifications](https://support.google.com/google-ads/answer/17091671?hl=en).

## 3. Prelaunch ads

Use these only with a native pre-order/pre-registration page or the launch-details page.

### Ad P1: Keep the dates close

**Asset:** `reminder-feed-1080x1350.png`

**Audience:** Runners planning a marathon, limited-entry race, or lottery.

**Primary text:**

> Registration dates end up in notes, tabs, and group texts. Race Poke keeps the races you care about in one place and lets you choose reminders for openings, deadlines, and lottery drawings. You still enter on the organizer's official site.

**Headline:**

> Keep race dates close

**Description:**

> Race reminders with friends. Coming soon for iOS and Android.

**CTA:** Learn More

**Destination:** `/download`

**Hypothesis:** Practical planning language will attract higher-intent visitors than broad running imagery.

### Ad P2: Know when the lottery opens

**Asset:** `entry-feed-1080x1350.png`

**Audience:** Runners interested in races with lottery or limited-entry processes.

**Primary text:**

> Follow the race and choose the dates that matter. Race Poke can remind you about selected openings, deadlines, and lottery drawings, then link you to the official race site. It does not enter the lottery for you.

**Headline:**

> Know when the lottery opens

**Description:**

> Follow. Remind. Enter on the official site.

**CTA:** Learn More

**Destination:** `/download`

**Hypothesis:** The specific lottery use case will convert fewer but more activated users.

### Ad P3: Know who's running

**Asset:** `friends-feed-1080x1350.png`

**Audience:** Running-club members and runners who plan races with friends.

**Primary text:**

> Planning the same race in three different group chats? Race Poke lets you follow races, choose reminders, and see which accepted friends are interested or racing.

**Headline:**

> Know who's running

**Description:**

> Race planning with accepted friends.

**CTA:** Learn More

**Destination:** `/download`

**Hypothesis:** Friend context will outperform reminder language for club and community traffic.

### Ad P4: Three-step story

**Asset:** `entry-story-1080x1920.png`

**Audience:** Broad adult running interest, United States and Canada.

**On-screen sequence:**

1. Follow the race.
2. Get the reminder.
3. Enter on the official site.

**Primary text:**

> One race plan. The organizer still handles entry.

**CTA:** Learn More

**Destination:** `/download`

**Hypothesis:** A complete, literal sequence will improve comprehension in a fast placement.

## 4. Postlaunch social ads

### Ad L1: Reminder utility

**Asset:** `reminder-feed-1080x1350.png`, with footer changed from “Coming soon” to “Free on iOS and Android.”

**Primary text A:**

> Follow races you care about. Choose reminders for registration openings, deadlines, and lottery drawings. When it is time to enter, Race Poke links you to the organizer's official site.

**Primary text B:**

> Keep race entry dates out of scattered notes and tabs. Follow the race in Race Poke, choose the useful reminders, and confirm every detail with the organizer.

**Headline A:** Follow the race

**Headline B:** Keep race dates close

**Description:** Free race reminders with friends.

**CTA:** Install Now

### Ad L2: Lottery intent

**Asset:** `entry-feed-1080x1350.png`

**Primary text A:**

> A race lottery can have an opening, a deadline, and a drawing date. Choose the reminders you want in Race Poke, then use the official race site to enter.

**Primary text B:**

> Race Poke helps with the dates. The organizer handles your entry. Follow the race, choose reminders, and open the official site when you are ready.

**Headline A:** Know when entry opens

**Headline B:** The dates, then the official site

**Description:** Race Poke does not submit your entry or guarantee a spot.

**CTA:** Install Now

### Ad L3: Friends

**Asset:** `friends-feed-1080x1350.png`

**Primary text A:**

> See which races your accepted friends are interested in or racing. Keep reminders and your running plans in the same app.

**Primary text B:**

> Follow the race. Add the friend. Know who's interested and who's racing.

**Headline A:** Know who's running

**Headline B:** Plan races with friends

**Description:** Only friends you have added back can see your races.

**CTA:** Install Now

### Ad L4: Product boundary

**Asset:** `entry-feed-1080x1350.png`

**Primary text:**

> Race Poke tracks race and registration dates available to the app, sends the push reminders you choose, and links to the official race website. It does not enter a lottery for you or guarantee a spot.

**Headline:** What Race Poke does

**Description:** A reminder is not an entry.

**CTA:** Install Now

**Use:** Retarget visitors who viewed the landing page but did not reach the store. Use only if the required consent and audience size exist.

## 5. Google App campaign text

Each line below is written to stand on its own because Google can combine text assets in different ways.

### Headlines, 30 characters or fewer

1. `Race reminders with friends`
2. `Know when race entry opens`
3. `Follow the races you want`
4. `Keep race dates close`
5. `See what friends are running`

### Descriptions, 90 characters or fewer

1. `Choose reminders for openings, deadlines, and lottery drawings.`
2. `Follow races, use the official entry site, and see what friends are running.`
3. `Race Poke keeps useful race dates and your running friends in one place.`
4. `Get the reminders you choose. Enter through the race organizer's website.`
5. `Track dates available to Race Poke. Always confirm with the organizer.`

### Ad group: reminders

Use headlines 1, 2, 3, and 4. Use descriptions 1, 3, 4, and 5. Supply `product-square`, `product-landscape`, and `product-vertical`.

**Primary conversion:** `reminder_created`

### Ad group: friends

Use headlines 1, 3, and 5. Use descriptions 2 and 3. Supply `product-landscape`, plus a later text-free friends vertical asset if this angle proves useful.

**Primary conversion:** start with `reminder_created`; test `friendship_accepted` only after it has enough volume to optimize reliably.

### Ad group: lottery

Use headlines 2, 3, and 4. Use descriptions 1, 4, and 5. Supply all three text-free assets.

**Primary conversion:** `reminder_created`

Do not optimize only to `official_site_opened`. Someone can open an organizer link without creating a reason to return.

## 6. Apple Ads plan

Apple search-results creative is primarily driven by the App Store product page and any assigned custom product page. The campaign work is keyword structure, bids, negatives, and page relevance.

### Campaign A: brand exact

Keywords:

- Race Poke
- RacePoke
- race poke app

Match: exact

Search Match: off

Destination: default product page

Goal: protect and measure existing demand, not discover new demand.

### Campaign B: category exact

Keyword hypotheses:

- race reminder
- race reminders
- marathon reminder
- race calendar
- running race calendar
- marathon calendar
- race registration
- marathon registration
- marathon lottery
- race lottery
- race tracker
- running race app

Match: exact

Search Match: off

Destination: reminder custom product page

Goal: activated users, not only downloads.

### Campaign C: discovery broad

Use the category terms as broad match.

Search Match: off

Destination: default or reminder product page

Add every exact term from brand and category campaigns as an exact negative here. Move good search terms into category exact and add them back as exact negatives in discovery.

### Campaign D: Search Match discovery

Keywords: none

Search Match: on

Destination: default product page

Use a separate budget so automatic discovery cannot consume the category budget.

### Initial negatives

Review these as exact and broad negatives based on actual queries:

- horse racing
- car racing
- NASCAR
- Formula 1
- race results
- runner tracking
- live race tracking
- marathon training
- running coach
- pace calculator
- race timer
- stopwatch
- betting
- race tickets
- ticket resale
- couch to 5k

Do not add “free” as a negative. The app is free.

### Competitor and race-name terms

Do not begin with competitor or named-race campaigns. Add them only if:

- the app is genuinely relevant to the query;
- the product page can support the expectation;
- race names are used factually and not as ad copy that implies affiliation;
- legal and platform policy review is complete;
- budget exists after category demand is covered.

Apple recommends separating brand, category, competitor, and discovery campaigns and using negatives to prevent overlap. See [Apple campaign structure](https://ads.apple.com/app-store/help/campaigns/0056-structure-campaigns) and [Apple negative keywords](https://ads.apple.com/app-store/help/keywords/0060-use-negative-keywords).

## 7. Reddit ads

Reddit copy should read like a clear tool description, not a testimonial.

### Reddit R1: registration dates

**Post title:**

> Follow race registration dates without pretending the app handles entry

**Body:**

> Race Poke lets you follow a race and choose reminders for registration openings, deadlines, and lottery drawings. When it is time to enter, it links to the organizer's official site. It does not submit the entry or guarantee a spot.

**Asset:** `entry-feed-1080x1350.png`

**CTA:** Learn More prelaunch, Install postlaunch

### Reddit R2: group planning

**Post title:**

> A place for race dates and the friends who are running

**Body:**

> Follow the races you care about, choose reminders, and see which accepted friends are interested or racing. Race Poke is for iOS and Android in the United States and Canada.

**Asset:** `friends-feed-1080x1350.png`

### Reddit R3: founder voice

**Post title:**

> I wanted a simpler way to keep lottery dates out of notes and group texts

**Body:**

> I built Race Poke to keep the dates around a race entry in one place. You choose reminders, check the organizer's current information, and enter on the official site. Accepted friends can also see what one another is interested in or racing. I would value blunt feedback on whether the flow is useful.

**Asset:** real product screen capture, not a staged testimonial

**Disclosure:** The advertiser/founder relationship must be clear in the account and copy.

Reddit's current app-install objective supports image, video, and carousel formats and reports install and post-install measures. See [Reddit app-install campaigns](https://www.business.reddit.com/campaign-objective/app-installs).

## 8. Short video scripts

### Video V1: the three dates, 15 seconds

**0 to 2 seconds**

On screen: registration opening, deadline, drawing written as three plain labels.

Voice/text:

> One race can have more than one date.

**2 to 6 seconds**

On screen: Discover and race-detail screens.

Voice/text:

> Follow the race in Race Poke.

**6 to 10 seconds**

On screen: create reminder action.

Voice/text:

> Choose the reminders you want.

**10 to 13 seconds**

On screen: official race website link.

Voice/text:

> Enter on the organizer's official site.

**13 to 15 seconds**

On screen: Race Poke mark and store destination.

Voice/text:

> Race Poke. Race reminders with friends.

### Video V2: who's running, 15 seconds

**0 to 3 seconds**

On screen: a group text with names and race links represented as generic shapes, no personal data.

Voice/text:

> Who is actually running this one?

**3 to 8 seconds**

On screen: Friends screen and a race interest.

Voice/text:

> See what your accepted friends are interested in or racing.

**8 to 12 seconds**

On screen: reminder action.

Voice/text:

> Keep the useful dates close too.

**12 to 15 seconds**

On screen: Race Poke mark.

Voice/text:

> Follow the race. Keep up with friends.

### Video V3: product boundary, 20 seconds

**0 to 4 seconds**

> Race Poke does three useful things.

**4 to 12 seconds**

> It tracks race dates available to the app, sends reminders you choose, and links to the official race site.

**12 to 17 seconds**

> It does not enter a lottery for you or guarantee a spot.

**17 to 20 seconds**

> A reminder is not an entry. It is a way to be ready.

This can be a founder-to-camera video with screen recordings. Keep the delivery matter-of-fact.

## 9. Google Search ads for the landing page

Use these only if the goal is pre-order, pre-registration, or an explicit launch list. Do not pay for generic website visits with no conversion destination.

### Responsive search headlines

- Race Reminders With Friends
- Follow Race Entry Dates
- Know When Entry Opens
- Keep Race Dates Close
- Marathon Lottery Reminders
- Follow Races You Care About
- Enter On The Official Site
- Race Poke For iOS And Android
- Plan Races With Friends
- Choose Your Race Reminders

### Descriptions

- Follow races and choose reminders for openings, deadlines, and lottery drawings.
- Race Poke links to the official organizer. It does not submit your race entry.
- Keep useful race dates and accepted friends' race plans in one place.
- Coming soon in the United States and Canada for adults 18 and older.

### Search keywords

Start with phrase or exact forms of:

- race registration reminder;
- marathon lottery reminder;
- marathon registration dates;
- race entry calendar;
- running race calendar;
- race reminder app.

Use the same negative-intent list as Apple Ads.

## 10. Club and newsletter promotion kit

### One-sentence description

> Race Poke lets runners follow races, choose reminders for registration and lottery dates, use the organizer's official site to enter, and see what accepted friends are running.

### Short club post

> We are testing Race Poke, a free app for keeping race entry dates and running friends in one place. Follow a race, choose reminders, and use the official race site to enter. If you try it, please tell us which race you expected to find and whether the reminder flow made sense.

### Newsletter paragraph

> Race Poke is a race reminder app for iOS and Android. Runners can follow races, choose push reminders for selected registration openings, deadlines, and lottery drawings, and see which accepted friends are interested or racing. Race Poke links to each organizer's official site and does not submit entries or guarantee spots.

### Partner CTA

Prelaunch:

> See launch details

Postlaunch:

> Get Race Poke

Avoid “Join the movement,” “Unlock your potential,” and similar generic language.

## 11. Email ads and lifecycle copy

### Launch email

**Subject:** Race Poke is ready

**Preview:** Follow a race, choose reminders, and keep up with friends.

**Body:**

> Race Poke is now available for iOS and Android in the United States and Canada.
>
> Follow the races you care about. Choose reminders for selected registration openings, deadlines, and lottery drawings. When it is time to enter, use the organizer's official race site.
>
> Accepted friends can also see which races one another is interested in or racing.
>
> Get Race Poke: [store link]
>
> Race information can change. Always confirm details with the organizer.

Send this once to people who explicitly requested a launch update. Do not add them to an ongoing newsletter without separate consent.

### Beta follow-up

**Subject:** Which race did you expect to find?

**Body:**

> Thanks for trying Race Poke. I have one question: which race did you expect to find first?
>
> If you created a reminder, I would also like to know whether the choices were clear. You can reply directly. No survey is required.

### Inactive-user research email

**Subject:** Did Race Poke have the race you wanted?

**Body:**

> You tried Race Poke but did not create a reminder. If you are willing to reply, was the race missing, was the date unclear, or did you want something else from the app?
>
> This is a product question, not a request to come back.

Use only when the contact and consent basis allows it.

## 12. Creative test matrix

| Test ID | Constant | Variation A | Variation B | Primary result |
| --- | --- | --- | --- | --- |
| C01 | Audience and destination | Planning photo | Product screen | Activated users per impression |
| C02 | Product screen | “Know when entry opens” | “Keep race dates close” | Cost per activated user |
| C03 | Reminder message | Short copy | Boundary explanation | Store conversion and activation |
| C04 | Friends asset | Group photo | Friends screen first | Accepted-friend activation |
| C05 | Story sequence | Three steps | Single reminder hook | Completed view and activation |
| C06 | Store page | Default | Reminder custom page | Product-page conversion |
| C07 | Founder video | Direct explanation | Screen-only walkthrough | Activated users per completed view |
| C08 | CTA | Learn More | Pre-order or Pre-register | Qualified store action |

Change one important variable per test. A new photo, headline, body, audience, and destination in the same comparison cannot explain why performance moved.

## 13. Naming and tracking

Use lowercase, stable names.

```text
utm_source=meta
utm_medium=paid_social
utm_campaign=usca_launch_reminders_2026q3
utm_content=planning_photo_copy_a_4x5
```

Suggested sources:

- `apple_ads`
- `google_ads`
- `meta`
- `reddit`
- `tiktok`
- `club_partner`
- `newsletter_partner`
- `founder_social`

Suggested campaign pattern:

```text
{market}_{phase}_{message}_{year-quarter}
```

Suggested creative pattern:

```text
{concept}_{format}_{copy-version}_{ratio}
```

Never put a person's name, email, phone number, username, or exact friend relationship into a tracking parameter.

Apple's App Store Connect campaign links can attribute product-page views, downloads, usage, and retention to a campaign token when privacy thresholds are met. See [Apple campaign links](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links).

## 14. Approval checklist

Before an ad goes live, record:

- owner;
- campaign and creative ID;
- exact destination;
- live store status;
- featured app version;
- featured race and date, if any;
- organizer source and last verified date, if any;
- claim review;
- privacy review;
- trademark and affiliation review;
- expiry date;
- conversion event;
- spend cap;
- pause rule.

If an asset features a race date, expire it automatically before that date becomes stale. Evergreen ads should feature product behavior rather than a specific deadline.
