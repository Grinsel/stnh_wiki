# STH_decision_events.652

- **Type:** Event
- **ID:** `STH_decision_events.652`
- **Listed in:** [Events > STH_decision_events](https://www.stnewhorizons.org/ai/events/groups/sth-decision-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_decision_events&selectedEvent=STH_decision_events.652](https://www.stnewhorizons.org/events.html?namespace=STH_decision_events&selectedEvent=STH_decision_events.652)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_decision_events` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `root`
- **Source file:** `STH_decision_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - **Randomly choose one of:**
        - **25:**
          - +800 Add Experience
        - **25:**
          - +600 Add Experience
        - **25:**
          - +300 Add Experience
        - **25:**
          - +150 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
