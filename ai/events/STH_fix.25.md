# STH_fix.25

- **Type:** Event
- **ID:** `STH_fix.25`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.25](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.25)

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

- **Pick a random country:**
  - **Where:**
    - Country flag *"xindi_council"* is set
  - Remember this as target *"xindi_grinsel"*
- **Create a new fleet:**
  - Name: Grinsel Special Fleet
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "xindi grinsel"
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Planet Destroyer
    - Graphical Culture: Xindi 01
  - **Set Location:**
    - **Target:** event_target:root.capital_scope
    - +100 Distance
    - Angle:

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
