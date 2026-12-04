# STH_MirrorUniverse_event.91

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.91`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.91](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.91)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_MirrorUniverse_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"mirrorMirror_event_finished"* is set
  - Country flag *"mirrorMirror_event_loyal"* is set
  - Country flag *"terran_empire"* is set
  - **None of these:**
    - Country flag *"terran_first_civilwar_prebegun"* is set
    - Country flag *"terran_first_civilwar_occured"* is set
    - Country flag *"recent_civil_war"* is set
    - Country flag *"sth_STH_MirrorUniverse_event.83"* is set
  - **For any owned planet where:**
    - Is not the capital
- **Then do:**
  - Trigger event [STH_MirrorUniverse_event.83](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md) after 7 days
- **Otherwise:**
  - Trigger event [STH_MirrorUniverse_event.91](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) after 360 days

## Triggered By (2)

Events that fire this event:

- [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md) - via its own effects (not a specific option)
- [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_MirrorUniverse_event.83`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md) - from the event's own effects (not a specific option)
- [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md)
- depth 1: [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) <- **this event**
- depth 2: [`STH_MirrorUniverse_event.83`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md)
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.84.md) (`STH_MirrorUniverse_event.84`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
