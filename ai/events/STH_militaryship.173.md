# Distress call received

- **Type:** Event
- **ID:** `STH_militaryship.173`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.173](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.173)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Distress call received (text key `STH_militaryship.173.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we must report that we could not save the \[ship_in_distress.GetName\] the damage done to its engines was too great and the overload quickly cascades through the main power grid resulting in complete destruction of the ship. We examined the wreckage but were unable to find any trace of what caused the issue. The loss of the ship and crew will be felt throughout the fleet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"ship_in_distress"* is set
  - Remove ship flag *"ship_in_distress"*
  - Destroy Ship: THIS
  - **The fleet:**
    - Set Event Locked: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Tiny Fixed Influence Cost: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
