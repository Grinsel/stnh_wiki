# STH_romulan_story.502

- **Type:** Event
- **ID:** `STH_romulan_story.502`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.502](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_romulan_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"corillian_remnant_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Relation:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_romulan_story.503](https://www.stnewhorizons.org/ai/events/STH_romulan_story.503.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.503.md) (`STH_romulan_story.503`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_romulan_story.502`](https://www.stnewhorizons.org/ai/events/STH_romulan_story.502.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_story.502`](https://www.stnewhorizons.org/ai/events/STH_romulan_story.502.md) <- **this event**
- depth 1: [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.503.md) (`STH_romulan_story.503`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
