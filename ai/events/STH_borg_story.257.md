# Operation Failed

- **Type:** Event
- **ID:** `STH_borg_story.257`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.257](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.257)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Operation Failed (text key `STH_borg_story.257.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion2` ([image](https://www.stnewhorizons.org/pictures/borg_explosion2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Objective failed. Severe damage detected. Structural failure imminent. \[This.GetName\] destroyed.

Detecting chroniton burst near last known target location. \[Root.random_perc\]% probability: Trans-temporal warp drive. Analyze pattern. Vessel identified: Federation Temporal Integrity Commission. Wells Class. USS Relativity.

Chance of retrieving critical drone asset: 0%

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- Destroy Ship: This
- **The fleet:**
  - Set Event Locked: **no**

## Triggered By (2)

Events that fire this event:

- [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`) - via option 1 "Adapt to target shield modulation. Reacquire tractor lock."
- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`) - via option 5 "Shift operational focus to new parameter: Terminate target."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`)
- depth 1: [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`)
- depth 2: [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`) <- **this event**
- depth 2: [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)
- depth 3: [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- depth 3: [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
