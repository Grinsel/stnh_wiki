# STH_decision_events.682

- **Type:** Event
- **ID:** `STH_decision_events.682`
- **Listed in:** [Events > STH_decision_events](https://www.stnewhorizons.org/ai/events/groups/sth-decision-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_decision_events&selectedEvent=STH_decision_events.682](https://www.stnewhorizons.org/events.html?namespace=STH_decision_events&selectedEvent=STH_decision_events.682)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_decision_events` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_decision_events.txt`

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Stnh Clear Ship Planetary Supply Projects: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
