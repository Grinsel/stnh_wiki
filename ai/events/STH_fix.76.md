# STH_fix.76

- **Type:** Event
- **ID:** `STH_fix.76`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.76](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.76)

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

- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Nor-Class Station
      - Graphical Culture: Cardassian 01
    - Set Fleet Stance: Passive
    - **The owner:**
      - **Create a new leader:**
        - Class: Scientist
        - Sub Type: Survey
        - Name:
        - Species: Owner Species
    - Set Location: Root.Capital Scope

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
