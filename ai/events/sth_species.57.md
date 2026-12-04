# sth_species.57

- **Type:** Event
- **ID:** `sth_species.57`
- **Listed in:** [Events > sth_species](https://www.stnewhorizons.org/ai/events/groups/sth-species.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.57](https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.57)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_species` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_species_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Species:**
    - Species flag *"species_ketracel_upkeep"* is set
- **Then do:**
  - Set country flag *"sth_uses_ketracel_white"*
- **Otherwise:**
  - Remove country flag *"sth_uses_ketracel_white"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_monthly_pulse_country`

## Flags set by this event

`sth_uses_ketracel_white`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
