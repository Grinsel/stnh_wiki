# Last Flight of the Protostar

- **Type:** Event
- **ID:** `STH_prodigy.91`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.91](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.91)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Last Flight of the Protostar (text key `STH_prodigy.91.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crew` ([image](https://www.stnewhorizons.org/pictures/prodigy_crew.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

The Protostar exits warp over Solum, and scanning the planet picks up the life signs of \[prodigy_hero_leader.GetName\], it will take as many of the crew as possible to pull of the rescue.

## Options (1)

1. Attempt the Rescue.

## Option 1 of 1: Attempt the Rescue.

Button text key: `STH_prodigy.91.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 2`
        - **The owner:**
          - Country flag *"prodigy_sleeping_zero"* is set
      - **Modifier:**
        - `factor = 2.5`
        - **The owner:**
          - Country flag *"prodigy_all_the_world_jankom"* is set
      - **Modifier:**
        - `factor = 2.5`
        - **The owner:**
          - Country flag *"prodigy_lostfound_gwyn_loyal"* is set
      - Trigger event [STH_prodigy.92](https://www.stnewhorizons.org/ai/events/STH_prodigy.92.md) after 1 days
    - **10:**
      - **Modifier:**
        - `factor = 2`
        - **The owner:**
          - Country flag *"prodigy_sleeping_no_zero"* is set
      - **Modifier:**
        - `factor = 2.5`
        - **The owner:**
          - Country flag *"prodigy_all_the_world_no_jankom"* is set
      - **Modifier:**
        - `factor = 2.5`
        - **The owner:**
          - Country flag *"prodigy_murf_died"* is set
      - Trigger event [STH_prodigy.92](https://www.stnewhorizons.org/ai/events/STH_prodigy.92.md) after 1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
