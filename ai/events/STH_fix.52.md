# STH_fix.52

- **Type:** Event
- **ID:** `STH_fix.52`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.52](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.52)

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

- **Pick a random system:**
  - **Where:**
    - **Any System Planet:**
      - Has Carrier Flag: Test1
  - **The star system:**
    - Set star flag *"delta_destination_1"*
- **Pick a random system:**
  - **Where:**
    - **Any System Planet:**
      - Has Carrier Flag: Test2
  - **The star system:**
    - Set star flag *"delta_destination_2"*
- **Pick a random system:**
  - **Where:**
    - **Any System Planet:**
      - Has Carrier Flag: Test3
  - **The star system:**
    - Set star flag *"gamma_destination_1"*

## Flags set by this event

`delta_destination_1`, `delta_destination_2`, `gamma_destination_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
