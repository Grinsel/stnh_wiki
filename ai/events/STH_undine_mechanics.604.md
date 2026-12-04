# STH_undine_mechanics.604

- **Type:** Event
- **ID:** `STH_undine_mechanics.604`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.604](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.604)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_mechanics_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: Macro Enemy
  - **Every Owned Ship:**
    - **The fleet:**
      - Destroy Fleet: This
  - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
