# country.1050.name

- **Type:** Event
- **ID:** `country.1050`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1050](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1050)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1050.name (as shown in the wiki's event list; text key `country.1050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

For the first time, the prototype Science Ship is plainly visible on sensors. It is orbiting dangerously close to the system's star, but appears otherwise unremarkable.

A simple optical scan reveals the ship's secret. Its hull is a standard design altered without much subtlety, now crisscrossed by a lattice of metal filaments likely acting as electromagnets at alternating, tightly-controlled voltages. By staying close to a star the ship can weakly warp its stellar emissions, wrapping them around itself as a form of camouflage.

While conceptually interesting, the technique has obvious practical drawbacks, as evidenced by the entire set-up now having been fried and rendered useless by prolonged exposure to solar radiation.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Star flag *"scientist_system_5"* is set
- **The owner:**
  - Event chain *"rogue_scientist_3_chain"* is active
  - **Not:** Country flag *"scisys_5"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"scisys_5"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Scientist
    - Remember this as target *"scientist_portrait"*
- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Remember this as target *"ship_position"*
- **The owner:**
  - Remember this as target *"owner_country"*
  - Remove Point Of Interest: Scientist Poi.5
  - **Add Event Chain Counter:**
    - Event Chain: Rogue Scientist 3 Chain
    - Counter: Scientist Apprehended
    - `amount = 1`
  - **Create a new fleet:**
    - Name: NAME Burnt-Out Science Ship
    - **Effect:**
      - Transfer ownership to: The previous scope
      - **Create Ship Design:**
        - Design: NAME Prototype
      - **Create a new ship:**
        - Name: NAME Research Expedition Vessel
        - Prefix: **no**
        - Design: Last Created Design
        - Graphical Culture: Event Target:Owner Country
        - Upgradable: **no**
        - **Effect:**
          - Set ship flag *"wandering_scientist_ship"*
          - Set Disabled: **yes**
          - Remember this as target *"wandering_ship"*
      - Set fleet flag *"wandering_scientist_fleet_flag"*
      - Set Location: Event Target:Ship Position

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `ONSCREEN`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [country.1051](https://www.stnewhorizons.org/ai/events/country.1051.md)

### Triggers events

- [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`)

## Triggers (1)

Events this event fires:

- [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`) <- **this event**
- depth 1: [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`)
- depth 2: [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`)
- depth 3: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`)
- depth 4: [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`)

## Flags set by this event

`scisys_5`, `wandering_scientist_fleet_flag`, `wandering_scientist_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
