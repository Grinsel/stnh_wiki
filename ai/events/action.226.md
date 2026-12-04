# action.226

- **Type:** Event
- **ID:** `action.226`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.226](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.226)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** The source -> The owner exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Every System Planet:**
    - **If the following is true:**
      - Has Mining Station: **yes**
    - **Then do:**
      - **Mining Station:**
        - Delete Fleet: This
    - **If the following is true:**
      - Has Research Station: **yes**
    - **Then do:**
      - **Research Station:**
        - Delete Fleet: This
    - **If the following is true:**
      - Has Observation Outpost: **yes**
    - **Then do:**
      - **Observation Outpost:**
        - Delete Fleet: This

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_system_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
