# Race Poke growth measurement specification

Prepared August 24, 2026

Status: proposed implementation contract

## 1. Goal

Measure whether acquisition produces runners who get lasting value from Race Poke without quietly changing the product's privacy position.

The system must answer:

1. Where did a user discover Race Poke?
2. Did the user follow a race or create a reminder?
3. Did the user use the official organizer link?
4. Did the user form an accepted friendship?
5. Did the user return at a useful time?
6. What did it cost to acquire that quality of user?
7. Did race-data or notification problems reduce trust?

## 2. Principles

### Measure actions, not identities

Analytics events must never include:

- phone number;
- email address;
- SMS code;
- contact-book data;
- friend username;
- free-form comments;
- report text;
- precise location;
- advertising identifier unless a separate, disclosed, lawful implementation requires it.

Use a random internal analytics subject ID that cannot be used as an app credential. Maintain account deletion behavior for its associated analytics data where technically and legally required.

### First-party before third-party

Start with:

- App Store Connect Analytics;
- Google Play Console and Google Ads reporting;
- privacy-preserving ad attribution supported by the platforms;
- first-party events sent to Race Poke's own backend;
- campaign and UTM parameters that contain no personal data.

Do not install several advertising SDKs merely to compare dashboards. Every SDK adds data flow, review work, failure modes, and disclosure obligations.

Apple describes AdAttributionKit as a way to measure ad campaigns while maintaining user privacy. See [AdAttributionKit](https://developer.apple.com/documentation/AdAttributionKit?changes=_4). Implementation still requires engineering and privacy review. This document does not assume that every ad network or flow supports the same attribution path.

### Event names are contracts

An event name and meaning cannot change silently. If behavior changes, version the event or record the schema version.

### Server truth where possible

Record durable actions at the system that confirms them:

- account creation at the API;
- reminder creation at the API;
- friendship acceptance at the API;
- race status change at the API.

Client-only actions such as screen views and permission prompts can be sent by the app, but they should not replace server-confirmed results.

### Quality beats completeness

A smaller set of trusted events is more useful than a large set with duplicate, delayed, or inconsistent definitions.

## 3. Core definitions

### Install

A first-time download as reported by the relevant app store or attributed ad platform. Do not infer a store install from account creation.

### New user

A new Race Poke account created successfully.

### Activated user

A new user who completes at least one of the following within seven days of account creation:

- follows a race through a saved interest/status action; or
- creates a reminder for a race.

If the product's data model treats creating a reminder as the act of following, calculate one canonical activation flag and retain the component event.

### Socially activated user

An activated user who also reaches at least one accepted friendship within 14 days of account creation.

### Active race planner

A user who has at least one future saved race, active reminder, or interested/racing status and performs a meaningful action during the measurement period.

Meaningful actions:

- opens Race Poke from a reminder;
- views or updates a saved race;
- creates or edits a reminder;
- opens the official race site;
- updates interested/racing status;
- responds to friend activity;
- accepts a friendship.

An automatic background refresh is not meaningful activity.

### Week-one retained planner

An activated user who performs a meaningful action between 7 × 24 and 14 × 24 hours after account creation.

### Week-four retained planner

An activated user who performs a meaningful action between day 28 and day 35 after account creation, or responds within seven days of a relevant future reminder when there was no useful reason to open during the fixed window.

Report the fixed-window and event-relative definitions separately. Do not combine them into one unexplained percentage.

## 4. Common event envelope

Every first-party event should include:

| Field | Type | Rule |
| --- | --- | --- |
| `event_id` | UUID | Unique for deduplication |
| `event_name` | string | Approved name from this document |
| `occurred_at` | timestamp | UTC from trusted clock where possible |
| `received_at` | timestamp | UTC at ingestion |
| `analytics_subject_id` | UUID | Random pseudonymous identifier |
| `session_id` | UUID or null | New after inactivity threshold, documented |
| `platform` | enum | `ios`, `android`, or `web` |
| `app_version` | string | Installed app version |
| `build_number` | string | Installed build |
| `schema_version` | integer | Starts at 1 |
| `market` | enum or null | `US`, `CA`, or allowed distribution market |
| `source` | string or null | Normalized acquisition source |
| `campaign_id` | string or null | Internal campaign name, no PII |
| `creative_id` | string or null | Internal creative name, no PII |
| `properties` | object | Event-specific allowlist only |

Do not accept arbitrary client properties. Validate an allowlist at ingestion.

Example:

```json
{
  "event_id": "3f837d4a-27d1-4e4d-a135-3fa18ddd3ad8",
  "event_name": "reminder_created",
  "occurred_at": "2026-08-24T14:30:00Z",
  "received_at": "2026-08-24T14:30:01Z",
  "analytics_subject_id": "1ab20744-53ec-40c2-9c78-95c5cb365ad7",
  "session_id": "d7dce6f4-9582-4aab-972a-a5ba83288f8e",
  "platform": "ios",
  "app_version": "1.0.0",
  "build_number": "100",
  "schema_version": 1,
  "market": "US",
  "source": "apple_ads",
  "campaign_id": "us_launch_category_2026q3",
  "creative_id": "reminder_cpp_v1",
  "properties": {
    "race_id": "internal-race-id",
    "reminder_type": "registration_open",
    "days_before": 7
  }
}
```

`race_id` is an internal catalog ID, not a user-entered string.

## 5. Event catalog

### Acquisition and onboarding

#### `first_open`

Fires once after the first successful app launch.

Properties:

- `install_source_available`: boolean
- `storefront`: `US`, `CA`, or null
- `deferred_deep_link_type`: approved enum or null

Do not fire again after ordinary app updates. If reinstall detection is uncertain, keep store-reported first-time downloads as the acquisition source of truth.

#### `account_creation_started`

Fires when a person begins the account flow.

Properties:

- `entry_point`: `onboarding`, `invite`, or approved value

#### `account_created`

Server-confirmed after the account is usable.

Properties:

- `entry_point`
- `seconds_from_first_open`, calculated server-side if timestamps exist

Do not include the phone number or username.

#### `onboarding_completed`

Fires when the required onboarding sequence ends.

Properties:

- `race_selected_during_onboarding`: boolean
- `reminder_created_during_onboarding`: boolean

### Race discovery

#### `race_search_completed`

Fires after results are returned.

Properties:

- `query_length_bucket`: `0`, `1_3`, `4_10`, `11_plus`
- `filter_distance`: approved category or null
- `filter_region`: broad region or null
- `result_count_bucket`: `0`, `1_5`, `6_20`, `21_plus`
- `latency_bucket_ms`: approved bucket

Do not send the search string. It can contain personal or unexpected content.

#### `race_viewed`

Fires when a race-detail screen becomes meaningfully visible.

Properties:

- `race_id`
- `entry_status`: approved enum
- `source_surface`: `search`, `discover`, `my_races`, `friend_activity`, `notification`, `deep_link`

#### `race_followed`

Server-confirmed when the product records a saved interest/follow state.

Properties:

- `race_id`
- `follow_type`: exact product enum
- `source_surface`

If this is not a separate product action, omit the event and use `reminder_created` or `race_status_updated` for activation.

#### `race_status_updated`

Server-confirmed.

Properties:

- `race_id`
- `previous_status`: approved enum or null
- `new_status`: `interested`, `racing`, `not_racing`, or current product enum
- `source_surface`

### Reminders and notification permission

#### `reminder_editor_opened`

Properties:

- `race_id`
- `existing_reminder`: boolean
- `source_surface`

#### `reminder_created`

Server-confirmed after at least one reminder choice is saved.

Properties:

- `race_id`
- `reminder_type`: `registration_open`, `registration_close`, `lottery_drawing`, or exact supported enum
- `days_before`: integer from approved range
- `notifications_currently_enabled`: boolean

Emit one event per saved reminder type or define an array contract. Do not switch between both representations.

#### `reminder_updated`

Server-confirmed.

Properties match `reminder_created` plus:

- `change_type`: `added`, `timing_changed`, `removed`

#### `notification_permission_context_shown`

Fires when Race Poke explains why push permission is useful.

Properties:

- `context`: `after_reminder`, `onboarding`, `settings`, or approved value

#### `notification_permission_prompted`

Fires immediately before the operating-system prompt.

Properties:

- `context`

#### `notification_permission_result`

Fires after the app can observe the current result.

Properties:

- `result`: `authorized`, `denied`, `provisional`, `unavailable`, or platform-supported enum
- `context`

#### `reminder_notification_received`

Use a server delivery or provider callback when available. Be precise about what “received” means. A provider acceptance is not proof that a person saw a notification.

Properties:

- `notification_id`
- `race_id`
- `reminder_type`
- `delivery_state`: exact technical state

#### `reminder_notification_opened`

Fires when a person opens the app from that notification.

Properties:

- `notification_id`
- `race_id`
- `reminder_type`
- `hours_from_scheduled_time_bucket`

### Organizer handoff

#### `official_site_opened`

Fires when Race Poke initiates an external official-site link.

Properties:

- `race_id`
- `link_type`: `registration`, `race_home`, or supported enum
- `source_surface`

Do not store the full URL in the event if it can contain query data. Keep the canonical organizer URL in the race catalog.

#### `official_site_link_failed`

Fires when the app detects a malformed or unavailable handoff.

Properties:

- `race_id`
- `failure_type`: approved technical enum

### Friends

#### `friend_discovery_opened`

Properties:

- `source_surface`: `tab`, `invite`, `race`, `onboarding`

#### `contact_permission_context_shown`

Properties:

- `context`

#### `contact_permission_result`

Properties:

- `result`: approved platform enum
- `context`

Do not send address-book size, phone numbers, or matching candidates into analytics.

#### `friend_request_sent`

Server-confirmed.

Properties:

- `method`: `username`, `contact_match`, `invite`, or supported enum
- `source_surface`

Do not include the recipient identifier.

#### `friendship_accepted`

Server-confirmed.

Properties:

- `request_age_bucket`: approved time bucket
- `method`: if safely retained from request

Record the event for both participants only if the definition clearly distinguishes accepter from requester. Suggested property:

- `user_role`: `requester` or `accepter`

#### `friend_invite_started`

Fires when a share or invitation flow opens.

Properties:

- `share_surface`: supported channel type without recipient
- `race_context_present`: boolean

#### `friend_invite_completed`

Fires only when the operating system or supported flow confirms completion to the extent available.

Properties:

- `share_surface`
- `race_context_present`

Do not call this an accepted invitation. Connect an invite to a later account only through an approved, non-PII referral token.

### Trust and safety

#### `race_data_issue_started`

Properties:

- `race_id`
- `issue_category`: `date`, `status`, `organizer_link`, `race_details`, `other`

Do not send free-form issue text to analytics. It belongs in the support system under its own retention and access policy.

#### `race_data_issue_resolved`

Server or operations event.

Properties:

- `race_id`
- `issue_category`
- `resolution_type`
- `hours_to_resolution_bucket`
- `affected_users_bucket`

#### `user_block_completed`

Properties:

- `source_surface`

Do not include either user's identifier in the analytics payload.

#### `report_submitted`

Properties:

- `report_category`: approved enum
- `source_surface`

Report content stays in the safety system, not analytics.

#### `account_deletion_completed`

Server-confirmed after the defined deletion workflow finishes.

Properties:

- `days_since_account_creation_bucket`

Do not attach free-form deletion feedback.

## 6. Derived tables

Build derived results from stable raw events. Do not make ad dashboards query raw client events directly.

### `user_acquisition`

One row per analytics subject:

- first open time;
- account creation time;
- platform;
- market;
- source;
- campaign;
- creative;
- store-reported attribution type;
- attribution confidence/availability;
- first race viewed time;
- first reminder time;
- activation time;
- first accepted friendship time;
- first official-site open time.

### `user_retention_windows`

One row per user per checkpoint:

- checkpoint: day 1, week 1, week 4;
- eligible window start/end;
- meaningful action present;
- active future race/reminder present;
- reminder-relative return present;
- friend-related return present.

### `campaign_daily`

One row per date, platform, source, campaign, and creative:

- spend;
- impressions;
- clicks/taps;
- store views;
- first-time downloads;
- accounts created;
- activated users;
- socially activated users;
- week-one retained planners when mature;
- week-four retained planners when mature;
- cost per install;
- cost per activated user;
- cost per retained planner.

Never fill immature retention cells with zero. Mark them `not_mature`.

### `race_data_quality_daily`

- issues opened;
- confirmed errors;
- corrections completed;
- median correction time;
- affected active reminders;
- broken organizer links;
- current catalog records past review date.

## 7. Attribution

### Source of truth by question

| Question | Preferred source |
| --- | --- |
| App Store impression and download | App Store Connect / Apple Ads |
| Google Play listing and install | Play Console / Google Ads |
| Account and reminder | Race Poke server |
| Notification prompt result | Client plus current OS status |
| Friendship accepted | Race Poke server |
| Media cost | Ad platform invoice/report |
| Campaign link visit | Store campaign link or web UTM |
| Retention | Race Poke first-party cohort, with store analytics as a comparison |

Apple App Store Connect campaign links can report product page views, downloads, usage, and retention tied to campaign tokens. Apple withholds small groups to protect privacy and requires activity before the campaign feature becomes available. See [Apple campaign links](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links).

Apple's store retention view is based on users who share diagnostics and usage information, so it may not equal a first-party account cohort. See [Apple app retention](https://developer.apple.com/help/app-store-connect-analytics/engagement/app-retention). Report both definitions with labels rather than trying to force them to match.

### Attribution windows

Store and ad platforms may use different click, view, install, and reporting windows. Store the reported attribution type and window metadata when available. Do not merge view-through and click-through results without labels.

### Last-click limits

An Apple campaign link can show that a link preceded a download, but it cannot reveal every earlier community post or conversation. Treat source attribution as a useful model, not complete history.

### Organic and partner links

Use stable campaign identifiers:

```text
source=club_partner
campaign=us_launch_clubs_2026q3
creative=club_one_page_v1
partner_id=random_non_personal_code
```

Do not put a club member, recipient, or friend name into a link.

## 8. Metrics and formulas

### Store conversion

```text
first-time downloads ÷ unique product page views
```

Use the store's definition when comparing store reports.

### Account conversion

```text
new accounts ÷ first opens
```

### Activation rate

```text
new users activated within 7 days ÷ new accounts
```

### Social activation rate

```text
new users socially activated within 14 days ÷ activated users
```

### Official-site handoff rate

```text
activated users with official_site_opened within 30 days ÷ activated users
```

### Week-one retained-planner rate

```text
activated users with a meaningful action in the week-one window
÷ activated users whose week-one window is mature
```

### Cost per activated user

```text
campaign spend ÷ attributed activated users
```

### Cost per week-four active planner

```text
campaign spend ÷ attributed users who qualify at the mature week-four checkpoint
```

### Invitation activation rate

```text
invite-attributed new users who activate within 7 days
÷ valid invite landing or store arrivals
```

Do not use `friend_invite_started` as the denominator. Opening a share sheet is not a sent invite.

### Race-data error rate

```text
confirmed catalog errors ÷ catalog records reviewed
```

Also report users and active reminders affected. One error on a high-interest race can matter more than several on unused records.

## 9. Dashboard views

### Executive weekly view

- weekly active race planners;
- new accounts;
- activated users;
- source mix;
- cost per activated user;
- mature week-one retained-planner rate;
- accepted friendships;
- confirmed race-data errors;
- median correction time.

### Acquisition view

Funnel by source, campaign, and creative:

```text
spend → click/tap → store view → install → account → reminder → retained planner
```

Show actual counts beside rates. A 50% conversion rate based on two users should not look like a winner.

### Product activation view

Segment by:

- platform;
- app version;
- market;
- first race entry status;
- source surface for first race;
- reminder type;
- acquisition source.

### Social view

- friend discovery opens;
- requests sent;
- friendships accepted;
- time to acceptance;
- activated users with a friend;
- retention with and without an accepted friend.

Do not infer that friends caused retention from an observational difference. More motivated users may be more likely to add friends. Use it as a signal for a controlled product test.

### Trust view

- data issues by category;
- organizer link failures;
- reminder delivery technical states;
- support contacts about entry confusion;
- blocks and reports;
- account deletions.

## 10. Data quality tests

Run these checks daily:

- `event_id` is unique;
- `received_at` is not earlier than `occurred_at` beyond allowed clock skew;
- event names and properties match the allowlist;
- no email-like or phone-like strings appear in properties;
- no raw search queries appear;
- server events are not duplicated by client retries;
- reminder type matches a real supported value;
- event `race_id` exists in the race catalog;
- platform and version are present for app events;
- campaign fields contain only approved patterns;
- deletion removes or irreversibly detaches required subject data according to policy;
- retention cohorts exclude users whose window has not matured.

Alert on:

- a 30% or larger day-over-day drop in server-confirmed core events when traffic is stable;
- first opens with no platform/version;
- reminder events with no account;
- official-site opens with missing race IDs;
- a campaign suddenly producing installs but no account events;
- notification opens exceeding technically reported sends.

The percentage values are operational alert starting points. Tune them to normal Race Poke variation.

## 11. Experiment record

Each experiment requires:

| Field | Example |
| --- | --- |
| ID | `C02` |
| Owner | Growth owner |
| Start | 2026-09-15 |
| End/decision | 2026-09-29 |
| Population | New US iOS users from Apple category search |
| Control | “Keep race dates close” page |
| Treatment | “Know when entry opens” page |
| Primary metric | Activated users / product-page view |
| Guardrail | Race-entry confusion contacts |
| Minimum spend/sample rule | Declared before launch |
| Attribution lag | Declared by source |
| Result | Counts, rate, interval/confidence where available |
| Decision | Keep, stop, rerun, or inconclusive |
| Notes | Season, app version, data incident |

Do not rewrite the primary metric after results arrive.

## 12. Privacy and governance checklist

Before measurement launches:

- inventory every SDK and outbound endpoint in iOS and Android builds;
- verify store privacy disclosures against observed network behavior;
- update the privacy policy if collection or sharing changes;
- define event retention periods;
- define access roles;
- define deletion behavior;
- define incident response;
- confirm whether consent is needed in each market and context;
- review ad-platform data terms;
- document cross-border processing;
- prohibit personal data in campaign names and URLs;
- test account deletion from app to analytics stores;
- obtain qualified legal advice for final decisions.

This specification is a product and engineering proposal, not legal advice.

## 13. Rollout

### Phase 1: first-party core

Implement and verify:

- `account_created`;
- `race_viewed`;
- `reminder_created`;
- `notification_permission_result`;
- `official_site_opened`;
- `friend_request_sent`;
- `friendship_accepted`;
- `race_status_updated`;
- `race_data_issue_resolved`;
- `account_deletion_completed`.

Build activation and week-one cohorts.

### Phase 2: acquisition joins

- ingest store downloads and campaign data;
- map campaign identifiers;
- join media cost at campaign/day level;
- calculate cost per activated user;
- verify unattributed traffic remains visible rather than forced into a channel.

### Phase 3: lifecycle quality

- reminder technical delivery states;
- reminder opens;
- friend-related returns;
- event-relative retention;
- correction impact by affected reminders.

### Phase 4: optimization

- send only approved activation events back to ad platforms when justified;
- compare install optimization with activation optimization;
- create mature cohort reports;
- automate pause alerts without automatically pausing spend until the logic is trusted.

## 14. Launch acceptance test

Before spending on acquisition, complete one end-to-end test on iOS and Android:

1. Tap a unique campaign link.
2. Reach the correct store destination.
3. Install or use an approved test path.
4. Create a new account.
5. Search for a known test race.
6. Create a reminder.
7. Enable or decline push permission.
8. Open the official-site link.
9. Send and accept a friend request using a second test account.
10. Confirm server events once, with correct timestamps and no PII.
11. Confirm campaign mapping after the platform's reporting delay.
12. Delete the account and verify the documented analytics behavior.

If this test fails, the campaign is not ready even if the ad preview looks correct.
