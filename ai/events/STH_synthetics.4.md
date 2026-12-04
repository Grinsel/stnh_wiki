# STH_synthetics.4

- **Type:** Event
- **ID:** `STH_synthetics.4`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.4](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**
  - Set fleet flag *"la_sirena_crew_leader_fleet"*
- **The leader:**
  - +200 Add Experience
  - Set leader flag *"la_sirena_crew_leader"*

## Flags set by this event

`la_sirena_crew_leader`, `la_sirena_crew_leader_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
