# action.229

- **Type:** Event
- **ID:** `action.229`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.229](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.229)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Origin Effect: **yes**
- **If the following is true:**
  - Has civic **Pompous Purists**
- **Then do:**
  - Force Remove Civic: Pompous Purists
  - **Change government:**
    - Cooldown: **no**
    - **Civics:**
      - Civic:
- **The source:**
  - Gain 80 intel on The root scope

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_released_as_vassal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
