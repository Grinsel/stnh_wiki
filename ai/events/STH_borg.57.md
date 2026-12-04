# STH_borg.57

- **Type:** Event
- **ID:** `STH_borg.57`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.57](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.57)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **The planet:**
    - **Carrier Event:**
      - Id: STH Borg.55

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
