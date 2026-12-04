# paragon.590

- **Type:** Event
- **ID:** `paragon.590`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.590](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.590)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **:**
  - +70 Chance
  - **The source:**
    - **If the following is true:**
      - Is Named Leader: **no**
    - **Then do:**
      - Set leader flag *"retirement_is_default"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`retirement_is_default`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
