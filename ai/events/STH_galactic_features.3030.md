# STH_galactic_features.3030

- **Type:** Event
- **ID:** `STH_galactic_features.3030`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3030](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3030)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_galactic_features_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"veridian_ship"*
- Set ship flag *"veridian_ship"*
- Apply modifier **"On the trail of Soran"** for 360 days
- **The leader:**
  - +250 Add Experience
  - Set leader flag *"veridian_ship_leader"*
  - Remember this globally as target *"veridian_ship_leader"*
  - Exile leader as: veridian_ship_leader
- **The fleet:**
  - Set fleet flag *"veridian_fleet"*
  - Set Event Locked: **yes**

## Flags set by this event

`veridian_fleet`, `veridian_ship`, `veridian_ship_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
