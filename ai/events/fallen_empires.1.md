# fallen_empires.1

- **Type:** Event
- **ID:** `fallen_empires.1`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.1](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.1)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `fallen_empires` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fallen_empire_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is a Fallen Empire
  - Is at peace
  - Fleet power: fewer than 5000
  - **Not:** Country flag *"fallen_empire_fleet_spawn"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"fallen_empire_fleet_spawn"* (3600 days)
  - **The capital planet:**
    - Create Fallen Empire Reinforcements: **yes**

## Flags set by this event

`fallen_empire_fleet_spawn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
