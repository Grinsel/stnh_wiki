# STH_hero_ship_design.5

- **Type:** Event
- **ID:** `STH_hero_ship_design.5`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.5](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_design.txt`

## Trigger Conditions

The event can only fire if:

- The source's source exists
- **The source's source:**
  - Fleet flag *"TerranUSSDefiant"* is set
  - **The owner:**
    - **Not:** Country flag *"DefiantChainActive"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"heroship"*
  - **If the following is true:**
    - **The owner:**
      - Has researched **Constitution & Federation Class Heavy Cruisers**
      - **Not:** Has researched **The Grand Experiment**
  - **Then do:**
    - **The owner:**
      - Remove country flag *"drydock_fed_hero_ship_constitution"*
  - **If the following is true:**
    - **The owner:**
      - **None of these:**
        - Has researched **Constitution & Federation Class Heavy Cruisers**
        - Has researched **The Grand Experiment**
  - **Then do:**
    - **The owner:**
      - Remove country flag *"drydock_fed_hero_ship_nx"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
