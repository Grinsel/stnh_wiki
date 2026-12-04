# Wanderlust: In Trouble

- **Type:** Event
- **ID:** `country.1030`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1030](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1030)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: In Trouble (text key `country.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

The ephemeral Science Ship remains difficult to detect, but apparently not difficult enough.

The blur of confused sensor readings that we have come to associate with the Head's ship is flanked on both sides by a pair of rather nasty-looking corvettes.

The Physicist Head is hailing us.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Star flag *"scientist_system_4"* is set
- **The owner:**
  - Event chain *"rogue_scientist_2_chain"* is active
  - **Not:** Country flag *"scisys_4"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"scisys_4"*
- **FROM:**
  - Set star flag *"current_scientist_4_system"*
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Remember this as target *"pirate_star"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - Trigger event [country.1031](https://www.stnewhorizons.org/ai/events/country.1031.md)

### Triggers events

- [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)

## Triggers (1)

Events this event fires:

- [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`) <- **this event**
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1042.md) (`country.1042`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)
- depth 6: [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`)
- depth 7: [Wanderlust: The Blinds](https://www.stnewhorizons.org/ai/events/country.1047.md) (`country.1047`)
- depth 7: [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`)
- depth 8: [`country.1043`](https://www.stnewhorizons.org/ai/events/country.1043.md)
- depth 8: [Wanderlust: Pirates Destroyed](https://www.stnewhorizons.org/ai/events/country.1061.md) (`country.1061`)
- depth 9: [`country.1060`](https://www.stnewhorizons.org/ai/events/country.1060.md)

## Flags set by this event

`current_scientist_4_system`, `scisys_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
