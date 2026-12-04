# factions.10

- **Type:** Event
- **ID:** `factions.10`
- **Listed in:** [Events > factions](https://www.stnewhorizons.org/ai/events/groups/factions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.10](https://www.stnewhorizons.org/events.html?namespace=factions&selectedEvent=factions.10)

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

- Country type is **Fail text**
- **The source:**
  - Is Guardian Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"killed_guardian"*

## Flags set by this event

`killed_guardian`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
