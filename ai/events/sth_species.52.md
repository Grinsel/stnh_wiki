# sth_species.52

- **Type:** Event
- **ID:** `sth_species.52`
- **Listed in:** [Events > sth_species](https://www.stnewhorizons.org/ai/events/groups/sth-species.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.52](https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.52)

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
  - **Not:** Country flag *"sth_species_pop_ethics_backfill_dirty"* is set
- **Then do:**
  - Set country flag *"sth_species_pop_ethics_backfill_dirty"*
- **If the following is true:**
  - Country flag *"sth_species_pop_ethics_backfill_cooldown"* is set
- **Then do:**
  - Remove country flag *"sth_species_pop_ethics_backfill_cooldown"*
- **If the following is true:**
  - **Not:** Global flag *"sth_species_refresh_dirty"* is set
- **Then do:**
  - Set global flag *"sth_species_refresh_dirty"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Flags set by this event

`sth_species_pop_ethics_backfill_dirty`, `sth_species_refresh_dirty`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
