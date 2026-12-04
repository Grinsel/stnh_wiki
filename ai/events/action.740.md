# action.740

- **Type:** Event
- **ID:** `action.740`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.740](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.740)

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

- **Create Message:**
  - Type: TOAST TRUCE IS OVER
  - Localization: Our truce with the (Hostile) is over.
  - `days = 30`
  - **Target:** from
  - **Variable:**
    - Type: Name
    - Localization: (Hostile)
    - Scope: From
- **The source:**
  - **Create Message:**
    - Type: TOAST TRUCE IS OVER
    - Localization: Our truce with the (Hostile) is over.
    - `days = 30`
    - **Target:** root
    - **Variable:**
      - Type: Name
      - Localization: (Hostile)
      - Scope: Root

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_truce_end`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
