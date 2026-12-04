# STH_components.5071

- **Type:** Event
- **ID:** `STH_components.5071`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5071](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5071)

## Properties

- **Event type:** Planet (`planet_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set planet flag *"sth_tactical_analysis_complete"*
- **The source -> The controller:**
  - Gain Physics Research +50, Society Research +25
- **The source:**
  - Apply modifier **"Tactical Analysis"** for 180 days
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - **If the following is true:**
        - **Not:** Leader flag *"leader_assist_cooldown"* is set
      - **Then do:**
        - +75 Add Experience
      - **Set Timed Leader Flag:**
        - Flag: Leader Assist Cooldown
        - `days = 90`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_sth_tactical_analysis`

## Flags set by this event

`leader_assist_cooldown`, `sth_tactical_analysis_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
