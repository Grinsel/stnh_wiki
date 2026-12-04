# Wanderlust: The Drones Defeated

- **Type:** Event
- **ID:** `country.1022`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1022](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: The Drones Defeated (text key `country.1022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:scientist_probe_system`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

It seems the drones left behind by the Researcher have been destroyed, by something or someone.

We should seize this opportunity to pick up the Head's trail.

A Special Project has been added to the Situation Log.

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **Target "scientist probe system":**
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - **Enable special project:**
      - Name: Wanderlust: What Was Left Behind
      - Location: This
      - Owner: Root
- ***Behind the scenes:***
  - **The source:**
    - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [`country.1021`](https://www.stnewhorizons.org/ai/events/country.1021.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`country.1021`](https://www.stnewhorizons.org/ai/events/country.1021.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.1021`](https://www.stnewhorizons.org/ai/events/country.1021.md)
- depth 1: [Wanderlust: The Drones Defeated](https://www.stnewhorizons.org/ai/events/country.1022.md) (`country.1022`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
