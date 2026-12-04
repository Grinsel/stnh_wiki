# game_start.10

- **Type:** Event
- **ID:** `game_start.10`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.10](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.10)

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

- Country type is **Unaffected Race**
- **Not:** Country flag *"is_sth_fallen_empire_start"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "game_start.10"*
- **Every Planet Within Border:**
  - **Where:**
    - Has Deposit For: Mining Station
    - Has Mining Station: **no**
  - **Create Mining Station:**
    - Owner: ROOT
- **Every Planet Within Border:**
  - **Where:**
    - Has Deposit For: Research Station
    - Has Research Station: **no**
  - **Create Research Station:**
    - Owner: ROOT
- **Start Situation:**
  - Type: Fallen Empire Behavior

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
