# STH_relics_flavour.810

- **Type:** Event
- **ID:** `STH_relics_flavour.810`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.810](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.810)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_relics_flavour.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 50
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 17
- Is Borg Empire: **no**
- Is player-controlled
- **None of the following:**
  - Has Relic: Tribble OR Has Relic: Some Tribbles OR Has Relic: More Tribbles OR Has Relic: Many Tribbles OR Has Relic: Too many Tribbles

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **1:**
    - **The owner:**
      - Add Relic: Tribble
  - **9:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
