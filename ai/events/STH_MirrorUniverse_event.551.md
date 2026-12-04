# STH_MirrorUniverse_event.551

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.551`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.551](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.551)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Mirror Klingon Cardassian Alliance Formation 2: **yes**
- *Log: "mirror_klingon_cardassian_alliance_formation_2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_cardassian_alliance"* is set
  - Trigger event [STH_MirrorUniverse_event.552](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.552.md) after 2 days
  - *Log: "mirror_klingon_cardassian_alliance_formation_2"*

## Triggered By (2)

Events that fire this event:

- [`STH_MirrorUniverse_event.550`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.550.md) - via its own effects (not a specific option)
- [`STH_MirrorUniverse_event.553`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.553.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_MirrorUniverse_event.552`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.552.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [`STH_MirrorUniverse_event.550`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.550.md)
- depth 4: [`STH_MirrorUniverse_event.551`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.551.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
