# STH_tng.26

- **Type:** Event
- **ID:** `STH_tng.26`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.26](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.26)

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

- **For every country:**
  - **Where:**
    - Country type is **Fail text** OR Country type is **Borg Collective**
  - **The capital planet:**
    - **The star system:**
      - **Starbase:**
        - Set starbase size: **Outpost**
        - Set starbase size: **Starbase (Level II)**
        - **Set starbase module:**
          - +1 Slot
          - Module: Shipyard
        - **Set Starbase Building:**
          - +1 Slot
          - Building: Crew Quarters

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
