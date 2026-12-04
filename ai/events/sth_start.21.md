# sth_start.21

- **Type:** Event
- **ID:** `sth_start.21`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.21](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Starbase:**
  - **Where:**
    - Has Starbase Module: Shipyard OR Has Starbase Module: Shipyard Undine OR Has Starbase Module: Shipyard Utopia
  - Set Ship Construction Type: Starbase Shipyard

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
