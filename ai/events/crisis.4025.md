# crisis.4025

- **Type:** Event
- **ID:** `crisis.4025`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4025](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_crisis_menace_objective_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Undine Empire: **yes**
  - Has ascension perk **The Weak will Perish**
- **The source's source:**
  - **Any one of:**
    - **Not:** Ship class is **Starbase**
    - **The fleet:**
      - Is Mobile: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Complete Crisis Objective: Crisobj Destroy Enemy Ships

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
