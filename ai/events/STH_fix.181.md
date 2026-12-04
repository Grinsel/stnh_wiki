# STH_fix.181

- **Type:** Event
- **ID:** `STH_fix.181`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.181](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.181)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every system:**
  - **Where:**
    - **Any one of:**
      - Star flag *"sealed_system"* is set
      - Star flag *"event_sealed"* is set
      - Star flag *"mirrorCrossover"* is set
      - Star flag *"mutara"* is set
      - Star flag *"badlands"* is set
      - Star flag *"bassen_rift"* is set
      - Star flag *"deep_space_system"* is set
      - Star flag *"galactic_barrier"* is set
      - Star flag *"sealed_borg"* is set
  - Apply modifier **"Sensors Blocked"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
