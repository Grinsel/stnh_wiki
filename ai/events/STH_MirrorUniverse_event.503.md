# Alliance Proposal

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.503`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.503](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Alliance Proposal (text key `STH_MirrorUniverse_event.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alliance_logo` ([image](https://www.stnewhorizons.org/pictures/alliance_logo.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

We have been approached by diplomats of the Cardassian Union with the proposal to form an Alliance to crush the mighty Terran Empire. Our current projections show that if the Terrans are allowed to continue to expand, they will soon be in a position to conquer the entire Alpha and Beta Quadrants.

If we were to join forces with the Cardassians, we would finally have a chance to wipe out the devious Terrans and their empire for good...

## Options (2)

1. Begin negotiations at once!
2. We do not need help from others...

## Option 1 of 2: Begin negotiations at once!

Button text key: `STH_MirrorUniverse_event.503.a`

### Effects

- ***Behind the scenes:***
  - **Target "mirror cardassian union":**
    - Trigger event [STH_MirrorUniverse_event.506](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 90`

### Triggers events

- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`)

## Option 2 of 2: We do not need help from others...

Button text key: `STH_MirrorUniverse_event.503.b`

### Effects

- ***Behind the scenes:***
  - **Target "mirror cardassian union":**
    - Trigger event [STH_MirrorUniverse_event.508](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.508.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Rejection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.508.md) (`STH_MirrorUniverse_event.508`)

## Triggered By (1)

Events that fire this event:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.502.md) (`STH_MirrorUniverse_event.502`) - via option 1 "Begin negotiations at once!"

## Triggers (2)

Events this event fires:

- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`) - from option 1
- [Rejection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.508.md) (`STH_MirrorUniverse_event.508`) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) (`STH_MirrorUniverse_event.509`)
- depth 4: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`)
- depth 5: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
