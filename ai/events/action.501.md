# action.501

- **Type:** Event
- **ID:** `action.501`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.501](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.501)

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

- Has authority type **Imperial**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - **If the following is true:**
    - **Not:** Has trait **\[triggered_imperial_name\]**
  - **Then do:**
    - Gain trait: **\[triggered_imperial_name\]**
  - **Set Variable To Random Value:**
    - Which: Ruler Age Mod
    - `min = 5`
    - `max = 15`
    - Rounded: **yes**
  - Add Age: Ruler Age Mod
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - Gain trait: **Random Common**
      - Gain trait: **Random Negative**
      - **Modifier:**
        - `factor = 0`
        - **The owner:**
          - Has valid civic: **Philosopher King**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_created`
- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
