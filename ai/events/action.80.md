# action.80

- **Type:** Event
- **ID:** `action.80`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.80](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.80)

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

- **Any one of:**
  - **All of:**
    - Last Changed Policy: Artificial Intelligence Policy
    - Has policy: *"ai_outlawed"*
    - **Any Owned Army:**
      - Army Type: Robot Army OR Army Type: Robotic Defense Army OR Army Type: Romulan Combat Platform OR Army Type: Robotic Garrison

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Last Changed Policy: Artificial Intelligence Policy
  - Has policy: *"ai_outlawed"*
- **Then do:**
  - **Every Owned Army:**
    - **Where:**
      - Army Type: Robot Army OR Army Type: Robotic Defense Army OR Army Type: Romulan Combat Platform OR Army Type: Robotic Garrison
    - Remove Army: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_policy_changed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
