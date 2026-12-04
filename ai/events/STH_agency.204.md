# Fleet from the Future

- **Type:** Event
- **ID:** `STH_agency.204`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.204](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Fleet from the Future (text key `STH_agency.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federation_flag_32` ([image](https://www.stnewhorizons.org/pictures/federation_flag_32.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The temporal rift opens and from it emerges a fleet from the 32nd Century ready and willng to do their duties as Starfleet officers to protect the future.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Spawn Future Fleet Large: **yes**
- **The newly created fleet:**
  - Transfer ownership to: Target "andromeda crisis country"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - **Create a new fleet:**
    - Name: 32nd Starfleet Fleet
    - **Settings:**
      - Uses Naval Capacity: **no**
    - **Effect:**
      - Transfer ownership to: Target "32 united federation of planets"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Destroyer
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Destroyer
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Destroyer
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Assault Vessel
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Assault Vessel
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Interdictor
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Interdictor
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Interdictor
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Flagship
        - Graphical Culture: Federation 32
        - Prefix: **yes**
      - Set Location: Event Target:Future Capital Fleed Spawn
- **The newly created fleet:**
  - Transfer ownership to: Target "united federation of planets"
  - **Every Owned Ship:**
    - Apply modifier **"32nd Century Ship"**

## Triggered By (1)

Events that fire this event:

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) - via option 5 "Recruit a large fleet."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`)
- depth 10: [Fleet from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.204.md) (`STH_agency.204`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
