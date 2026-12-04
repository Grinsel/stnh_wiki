# game_start.33

- **Type:** Event
- **ID:** `game_start.33`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.33](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.33)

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

- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Planet Within Border:**
  - **Where:**
    - Has Deposit For: Mining Station
    - Has Carrier Flag: Starting Mining Target
    - Has Mining Station: **no**
    - **The root scope:**
      - Is Low Tech Start: **no**
  - **Create Mining Station:**
    - Owner: ROOT
- **Every Planet Within Border:**
  - **Where:**
    - Has Deposit For: Research Station
    - Has Carrier Flag: Starting Research Target
    - Has Research Station: **no**
    - **The root scope:**
      - Is Low Tech Start: **no**
  - **Create Research Station:**
    - Owner: ROOT

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
