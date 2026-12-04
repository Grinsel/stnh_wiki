# Distress call received

- **Type:** Event
- **ID:** `STH_militaryship.172`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.172](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.172)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Distress call received (text key `STH_militaryship.172.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

On arriving at the scene and investigating the damaged \[ship_in_distress.GetName\] it is clear they were attacked by unknown assailants. Unfortunately no evidence could be found to identify who attacked our ship. After some effort the crews were able to restore life support and minimal engine power to allow the ship to limp back to a friendly shipyard.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"ship_in_distress"* is set
  - Set Disabled: **no**
  - **The fleet:**
    - Set Event Locked: **no**
  - Remove ship flag *"ship_in_distress"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"ship_in_distress"* is set
    - Remove ship flag *"ship_in_distress"*
    - **The fleet:**
      - Set Event Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
