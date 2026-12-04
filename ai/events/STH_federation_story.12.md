# STH_federation_story.12

- **Type:** Event
- **ID:** `STH_federation_story.12`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.12](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.12)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is In Combat: **no**
- **Then do:**
  - Delete Fleet: This
  - **Target "augmentTargetCountry":**
    - Trigger event [STH_federation_story.13](https://www.stnewhorizons.org/ai/events/STH_federation_story.13.md)
  - **The owner:**
    - Destroy country: yes
- **Otherwise:**
  - Trigger event [STH_federation_story.12](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md) after 14 days

## Triggered By (2)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.10.md) (`STH_federation_story.10`) - via its own effects (not a specific option)
- [`STH_federation_story.12`](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_federation_story.12`](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md) - from the event's own effects (not a specific option)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.13.md) (`STH_federation_story.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.10.md) (`STH_federation_story.10`)
- depth 5: [`STH_federation_story.12`](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
