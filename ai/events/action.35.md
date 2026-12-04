# action.35

- **Type:** Event
- **ID:** `action.35`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.35](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.35)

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

- Last Changed Policy: Interference
- Has policy: *"interference_not_allowed"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Controlled Ship:**
  - **Where:**
    - **The fleet:**
      - Ship size is **Observation Station**
  - **The fleet:**
    - **If the following is true:**
      - Has Mission: Specimen Collection OR Has Mission: Primitives FER OR Has Mission: Primitives CAR OR Has Mission: Primitives FED2
    - **Then do:**
      - Set Mission: Passive Observation

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_policy_changed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
