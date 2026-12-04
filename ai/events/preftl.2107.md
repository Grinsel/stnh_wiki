# preftl.2107

- **Type:** Event
- **ID:** `preftl.2107`
- **Listed in:** [Events > preftl](groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2107](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2107)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Current Situation Approach: Watch and Learn
- **Then do:**
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [preftl.2136](preftl.2136.md)
    - **40:**
      - Trigger event [preftl.2140](preftl.2140.md)
- **If the following is true:**
  - Current Situation Approach: Prevent Singularity
- **Then do:**
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [preftl.2150](preftl.2150.md)
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - **Target -> The owner:**
          - Current Awareness Level: Full
      - Trigger event [preftl.2155](preftl.2155.md)
- **If the following is true:**
  - Current Situation Approach: Promote Singularity
- **Then do:**
  - Trigger event [preftl.2160](preftl.2160.md)

---

[Events index](index.md) | [All areas](../index.md)
