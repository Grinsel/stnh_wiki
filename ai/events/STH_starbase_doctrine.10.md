# STH_starbase_doctrine.10

- **Type:** Event
- **ID:** `STH_starbase_doctrine.10`
- **Listed in:** [Events > STH_starbase_doctrine](https://www.stnewhorizons.org/ai/events/groups/sth-starbase-doctrine.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_starbase_doctrine&selectedEvent=STH_starbase_doctrine.10](https://www.stnewhorizons.org/events.html?namespace=STH_starbase_doctrine&selectedEvent=STH_starbase_doctrine.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_starbase_doctrine` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_starbase_doctrine_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- Is Starbase Doctrine Fixed Defense: **yes**
- Sth Starbase Doctrine Needs Refresh: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Has policy: *"sth_starbase_doctrine_perimeter_sensor_net"*
- **Then do:**
  - **If the following is true:**
    - Is Defense Platform Ship: **yes**
  - **Then do:**
    - **Sth Set Starbase Doctrine Modifier:**
      - Modifier: Perimeter Sensor Net
  - **Otherwise:**
    - **Sth Set Starbase Doctrine Modifier:**
      - Modifier: Perimeter Sensor Net
- **Otherwise, if:**
  - **The owner:**
    - Has policy: *"sth_starbase_doctrine_reinforced_defensive_grid"*
- **Then do:**
  - **If the following is true:**
    - Is Defense Platform Ship: **yes**
  - **Then do:**
    - **Sth Set Starbase Doctrine Modifier:**
      - Modifier: Reinforced Defensive Grid
  - **Otherwise:**
    - **Sth Set Starbase Doctrine Modifier:**
      - Modifier: Reinforced Defensive Grid
- **Otherwise, if:**
  - **The owner:**
    - Has policy: *"sth_starbase_doctrine_tactical_fire_control"*
- **Then do:**
  - **If the following is true:**
    - Is Defense Platform Ship: **yes**
  - **Then do:**
    - **Sth Set Starbase Doctrine Modifier:**
      - Modifier: Tactical Fire-Control
  - **Otherwise:**
    - **Sth Set Starbase Doctrine Modifier:**
      - Modifier: Tactical Fire-Control
- **Otherwise:**
  - Sth Clear Starbase Doctrine Modifier: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`
- `on_ship_upgraded`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
