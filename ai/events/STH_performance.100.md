# STH_performance.100

- **Type:** Event
- **ID:** `STH_performance.100`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.100](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Species:**
  - Remove Species Flag: Sth Species Robotic
  - **If the following is true:**
    - Is Robotic Species: OR Has trait **Assimilated**
  - **Then do:**
    - Set species flag *"sth_species_no_ethics"*
  - **If the following is true:**
    - Has trait **Partially Assimilated** OR Has trait **Assimilated**
  - **Then do:**
    - Set species flag *"assimilated_species"*

## Flags set by this event

`assimilated_species`, `sth_species_no_ethics`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
