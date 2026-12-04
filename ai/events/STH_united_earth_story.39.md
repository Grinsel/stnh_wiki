# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.39`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.39](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKumari1` ([image](https://www.stnewhorizons.org/pictures/expanseKumari1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Having followed the Kemocite shipments to a nearby system the Enterprise has encountered an Andorian vessel, the Kumari under Commander Shran of the Imperial Guard.

Shran offers the Kumari's services to assist the Enterprise, insisting on sending an engineering team to upgrade and repair various systems.

Deriding the Vulcan High Command for its lack of support for the \[Root.GetName\] efforts against the Xindi, Captain \[xindi_probe_leader.GetName\] can't help but feel there's more to the Andorian presence in the Expanse.

While the two vessels sit at the edge of the system, their sensors detect a massive energy discharge in the inner asteroid belt as a Dwarf Planet is vaporised, further confirming the threat of another Xindi weapon.

## Options (2)

1. Reject assistance.
2. Accept assistance.

## Option 1 of 2: Reject assistance.

Button text key: `STH_united_earth_story.39.a`

### Effects

- Trigger event [STH_united_earth_story.40](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)

## Option 2 of 2: Accept assistance.

Button text key: `STH_united_earth_story.39.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_united_earth_story.41](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.41.md)
    - **25:**
      - Trigger event [STH_united_earth_story.42](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.42.md)
- Tiny Economy Bundle: **yes**

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.41.md) (`STH_united_earth_story.41`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.42.md) (`STH_united_earth_story.42`)

## Triggered By (9)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.37.md) (`STH_united_earth_story.37`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md) (`STH_united_earth_story.38`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) (`STH_united_earth_story.80`) - via option 2 "The mission comes first."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) (`STH_united_earth_story.81`) - via option 3 "We must not intervene. Back to the mission."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.82.md) (`STH_united_earth_story.82`) - via option 1 "Unfortunate."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.83.md) (`STH_united_earth_story.83`) - via option 2 "Let them develop peacefully on their own."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.84.md) (`STH_united_earth_story.84`) - via option 1 "Unfortunate."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.87.md) (`STH_united_earth_story.87`) - via option 1 "Offer to relocate both communities.", option 2 "Offer to relocate the Human population.", option 3 "Offer to support the colony's independent development."

## Triggers (3)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.41.md) (`STH_united_earth_story.41`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.42.md) (`STH_united_earth_story.42`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
