# STH_fix.34

- **Type:** Event
- **ID:** `STH_fix.34`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.34](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - Planet class is **Class SF (Fluidic Giant)** OR Planet class is **Class UF (Fluidic Giant)** OR Planet class is **Class IF (Fluidic Giant)**
    - **The star system:**
      - **Not:** Star flag *"fluidic_space"* is set
  - Change Pc: Class J (Gas Giant)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
