# Alliance Proposal

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.502`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.502](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Alliance Proposal (text key `STH_MirrorUniverse_event.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alliance_logo` ([image](https://www.stnewhorizons.org/pictures/alliance_logo.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The Terran Empire is becoming a dangerous threat to the future of the Alpha and Beta Quadrants. Their power and influence already greatly exceeds our own and unless something is done to stop them, they will soon be in a position to wipe us out. However, if we were to form an Alliance with another empire, then we may be able to turn the tide against the Terrans once and for all.

The only other power that has similar ideals of our own and that would be amenable to such a proposal is the Klingon Empire. Our diplomats have drawn up proposals to present to the Klingons, in the hope that they agree to join forces with us. Then we may finally have the chance to rid the galaxy of the devious Terrans and their empire, once and for all...

## Options (2)

1. Begin negotiations at once!
2. We do not need help from others...

## Option 1 of 2: Begin negotiations at once!

Button text key: `STH_MirrorUniverse_event.502.a`

### Effects

- ***Behind the scenes:***
  - **Target "mirror klingon empire":**
    - Trigger event [STH_MirrorUniverse_event.503](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 90`

### Triggers events

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`)

## Option 2 of 2: We do not need help from others...

Button text key: `STH_MirrorUniverse_event.502.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Triggers (1)

Events this event fires:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) (`STH_MirrorUniverse_event.509`)
- depth 4: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`)
- depth 5: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`)
- depth 6: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.502.md) (`STH_MirrorUniverse_event.502`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
