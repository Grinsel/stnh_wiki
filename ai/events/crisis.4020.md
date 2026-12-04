# crisis.4020

- **Type:** Event
- **ID:** `crisis.4020`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4020](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4020)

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

- Country type is **Fail text** OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
- The source exists
- **The source:**
  - Is Undine Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Complete Crisis Objective: Crisobj Destroy Empires

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
