# STH_hero_ship_design.9

- **Type:** Event
- **ID:** `STH_hero_ship_design.9`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.9](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_design.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[Root.GetName\]"*
- *Log: "\[THIS.GetName\]"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_disbanded`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
