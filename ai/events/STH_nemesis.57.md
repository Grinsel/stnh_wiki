# STH_nemesis.57

- **Type:** Event
- **ID:** `STH_nemesis.57`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.57](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.57)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_nemesis_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"nemesis_defeated"* is set
- Country flag *"romulan_star_empire"* is set
- FROM exists
- **FROM:**
  - Is Stnh Commander: **yes**
  - Leader flag *"donatra_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"donatra_survived"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
