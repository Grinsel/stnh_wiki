# fedvote.2

- **Type:** Event
- **ID:** `fedvote.2`
- **Listed in:** [Events > fedvote](https://www.stnewhorizons.org/ai/events/groups/fedvote.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fedvote&selectedEvent=fedvote.2](https://www.stnewhorizons.org/events.html?namespace=fedvote&selectedEvent=fedvote.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fedvote` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fed_vote_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The federation:**
  - **If the following is true:**
    - Has Federation Setting: Failed Vote Half Price
  - **Then do:**
    - -5 Add Cohesion
  - **Otherwise:**
    - -10 Add Cohesion

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_federation_law_vote_failed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
