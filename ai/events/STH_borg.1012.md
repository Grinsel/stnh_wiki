# STH_borg.1012

- **Type:** Event
- **ID:** `STH_borg.1012`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1012](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1012)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Borg Empire: **yes**
  - **Any Owned Megastructure:**
    - Is Megastructure Type: Underspace Corridor OR Is Megastructure Type: Starfleet Naval Museum OR Is Megastructure Type: Klingon War Museum OR Is Megastructure Type: Praetorian Naval Museum OR Is Megastructure Type: Utopia Planitia Fleet Yards

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Every Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: Underspace Corridor OR Is Megastructure Type: Starfleet Naval Museum OR Is Megastructure Type: Klingon War Museum OR Is Megastructure Type: Praetorian Naval Museum OR Is Megastructure Type: Utopia Planitia Fleet Yards
    - Remove Megastructure: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
