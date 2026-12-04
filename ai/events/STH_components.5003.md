# STH_components.5003

- **Type:** Event
- **ID:** `STH_components.5003`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5003](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5003)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Cloaked: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Cloaking Active: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_combat_joined_attacker`
- `on_fleet_combat_joined_defender`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
