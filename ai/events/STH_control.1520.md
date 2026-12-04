# STH_control.1520

- **Type:** Event
- **ID:** `STH_control.1520`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.1520](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.1520)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_control_ai_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"AI_attack_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear Orders: **yes**
- **Auto Move To Planet:**
  - **Target:** event_target:ai_control_target_planet
  - Clear Auto Move On Arrival: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
