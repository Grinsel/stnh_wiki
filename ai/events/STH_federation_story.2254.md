# STH_federation_story.2254

- **Type:** Event
- **ID:** `STH_federation_story.2254`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2254](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2254)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"whale_probe_country"* is set
- Country flag *"whale_probe_crisis"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"whale_probe_crisis"* is set
  - Trigger event [STH_federation_story.2255](https://www.stnewhorizons.org/ai/events/STH_federation_story.2255.md)
- **The source:**
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Whale Population](https://www.stnewhorizons.org/ai/events/STH_federation_story.2255.md) (`STH_federation_story.2255`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_story.2254`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2254.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.2254`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2254.md) <- **this event**
- depth 1: [Whale Population](https://www.stnewhorizons.org/ai/events/STH_federation_story.2255.md) (`STH_federation_story.2255`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
