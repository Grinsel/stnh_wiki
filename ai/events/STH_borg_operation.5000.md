# STH_borg_operation.5000

- **Type:** Event
- **ID:** `STH_borg_operation.5000`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.5000](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_operation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Depending on:**
  - Trigger: Is Country Type
  - **Borg Collective:**
    - **The source:**
      - **Every Controlled Ship:**
        - Set variable *"borg_collective_remodulate_difficulty"* = 0.1
  - **Borg Cooperative:**
    - **The source:**
      - **Every Controlled Ship:**
        - Set variable *"borg_cooperative_remodulate_difficulty"* = 0.1
  - **Unimatrix Zero:**
    - **The source:**
      - **Every Controlled Ship:**
        - Set variable *"unimatrix_zero_remodulate_difficulty"* = 0.1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
