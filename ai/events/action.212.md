# action.212

- **Type:** Event
- **ID:** `action.212`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.212](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.212)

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

- **The federation:**
  - **For any member where:**
    - Is an overlord
    - Is not primitive
    - **For any subject where:**
      - Is Member World: **no**
      - **Not:** Is In Federation With: Prev

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The federation:**
  - **Every Member:**
    - **Where:**
      - Is an overlord
      - **For any subject where:**
        - **Not:** Is In Federation With: Prev
    - **Every Subject:**
      - **Where:**
        - Is Member World: **no**
        - **Not:** Is In Federation With: Prev
      - **Join Alliance:**
        - Who: Root
        - Override Requirements: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
