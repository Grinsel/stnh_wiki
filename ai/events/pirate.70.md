# pirate.70

- **Type:** Event
- **ID:** `pirate.70`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.70](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.70)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pirate_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship class is **Starbase**
- The source exists
- **The source:**
  - **The owner:**
    - Country type is **Pirate**
    - **Not:** Country flag *"disable_pirate_starbase_spawning"* is set
- **The star system:**
  - **None of the following:**
    - **For any fleet in system where:**
      - Ship size is **Asteroid Outpost**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Planet:**
    - Remember this as target *"pirate_base_location"*
- **Create a new fleet:**
  - Name: NAME Pirate Station
  - **Effect:**
    - Transfer ownership to: The source -> The owner
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Nest
      - Graphical Culture: Pirate 01
    - Set Location: Event Target:Pirate Base Location

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disabled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
