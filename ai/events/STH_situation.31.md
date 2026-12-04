# STH_situation.31

- **Type:** Event
- **ID:** `STH_situation.31`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.31](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.31)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Situation Dominion War Dispute

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - **Set Timed Situation Flag:**
      - Flag: STH Situation.31 A
      - `days = 30`
  - **33:**
    - **Set Timed Situation Flag:**
      - Flag: STH Situation.31 B
      - `days = 30`
  - **33:**
    - **Set Timed Situation Flag:**
      - Flag: STH Situation.31 C
      - `days = 30`
- Trigger event [STH_situation.32](https://www.stnewhorizons.org/ai/events/STH_situation.32.md) after 2 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
