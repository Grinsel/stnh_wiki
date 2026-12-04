# game_start.71

- **Type:** Event
- **ID:** `game_start.71`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.71](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.71)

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

- *Log: "Russ Test 2"*
- Assign Governor Effect: **yes**
- **For every owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - Is idle/unassigned
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Ship class is **Military Ship**
        - **Not:** The leader exists
      - Assign leader: Two scopes back
- **For every owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Is idle/unassigned
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Ship class is **Science Ship**
        - **Not:** The leader exists
      - Assign leader: Two scopes back
- **For every owned leader:**
  - **Where:**
    - Is idle/unassigned
    - Is Councilor: **no**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_created`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
