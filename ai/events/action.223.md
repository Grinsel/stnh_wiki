# action.223

- **Type:** Event
- **ID:** `action.223`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.223](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.223)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- starbase exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Starbase:**
  - **If the following is true:**
    - **The owner:**
      - Is a Gestalt Consciousness
  - **Then do:**
    - **Remove Starbase Building:**
      - Building: Offworld Trading Company
    - **Remove Starbase Module:**
      - Module: Trading Hub

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
