# game_start.70

- **Type:** Event
- **ID:** `game_start.70`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.70](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `game_start` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `game_start.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text** OR Country type is **Unaffected Race**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country type is **Unaffected Race**
- **Then do:**
  - **For every owned leader:**
    - **Where:**
      - Is Councilor: **yes**
      - Is not the ruler
    - +9 Add Skill
    - Set Gestalt Node Protrait Effect: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
