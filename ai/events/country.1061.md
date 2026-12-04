# Wanderlust: Pirates Destroyed

- **Type:** Event
- **ID:** `country.1061`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1061](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1061)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: Pirates Destroyed (text key `country.1061.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_star`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

The Sunblaster Pirates threatening the Head of Research have been destroyed by some hand not our own.

The Head Physicist is hailing us.

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Remove country flag *"scientist_aggressor_pirates"*
  - **FROM:**
    - Destroy country: yes
  - Trigger event [country.1045](https://www.stnewhorizons.org/ai/events/country.1045.md)

### Triggers events

- [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`)

## Triggered By (1)

Events that fire this event:

- [`country.1060`](https://www.stnewhorizons.org/ai/events/country.1060.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)
- depth 6: [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`)
- depth 7: [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`)
- depth 8: [Wanderlust: Pirates Destroyed](https://www.stnewhorizons.org/ai/events/country.1061.md) (`country.1061`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
