# action.406

- **Type:** Event
- **ID:** `action.406`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.406](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.406)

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

- **FROM:**
  - Is Heroic Leader: OR Is Named Leader:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - Is Pool Leader: **yes**
    - Is Named Leader: **no**
  - **Then do:**
    - **Randomly choose one of:**
      - **90:**
        - **Modifier:**
          - `factor = 100`
          - Is Named Leader: **yes**
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Is Named Leader: **yes**
        - Gain trait: **Random Common**
        - Gain trait: **Random Negative**
        - **Subtract Variable:**
          - Which: Leader Pending Negative Traits Unmodified
          - `value = 1`
    - **Randomly choose one of:**
      - **10:**
        - **Modifier:**
          - `factor = 100`
          - Is Named Leader: **yes**
      - **20:**
        - +5 Add Age
      - **40:**
        - +10 Add Age
      - **20:**
        - +15 Add Age
      - **10:**
        - +20 Add Age
    - **Randomly choose one of:**
      - **94:**
        - **Modifier:**
          - `factor = 1000`
          - Is Named Leader: **yes**
      - **5:**
        - +1 Add Skill
      - **1:**
        - +2 Add Skill

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
