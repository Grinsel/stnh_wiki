# STH_situation.50

- **Type:** Event
- **ID:** `STH_situation.50`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.50](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_situation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominion_war_situation_target"*
- **Start Situation:**
  - Type: The Gamma Quadrant.
  - **Effect:**
    - **If the following is true:**
      - **The owner:**
        - Canon Mode Activated: **no**
    - **Then do:**
      - +10 Add Situation Progress

## Flags set by this event

`dominion_war_situation_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
