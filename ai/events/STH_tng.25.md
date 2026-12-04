# STH_tng.25

- **Type:** Event
- **ID:** `STH_tng.25`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.25](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Uses Phaser Weapons New: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Phaser Weaponry Breakthrough
- **If the following is true:**
  - Uses Disruptor Weapons Any: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Disruptor Weaponry Breakthrough
- **If the following is true:**
  - Uses Plasma Weapons: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Plasma Weaponry Breakthrough
- **If the following is true:**
  - Uses Antiproton Weapons: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Antiproton Weaponry Breakthrough
- **If the following is true:**
  - Uses Antiproton Weapons: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Polaron Weaponry Breakthrough
- **If the following is true:**
  - Uses Antiproton Weapons: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Tetryonic Weaponry Breakthrough

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
