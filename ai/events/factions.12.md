# factions.12

- **Type:** Event
- **ID:** `factions.12`
- **Listed in:** [Events > factions](https://www.stnewhorizons.org/ai/events/groups/factions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.12](https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `factions` (faction: generic, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `faction_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country type is **Primitive**
- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_primitive_invasion"* (7200 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

## Flags set by this event

`recent_primitive_invasion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
