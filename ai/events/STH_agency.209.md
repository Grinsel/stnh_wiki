# Heroes arrive to aid the fight

- **Type:** Event
- **ID:** `STH_agency.209`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.209](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.209)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Heroes arrive to aid the fight (text key `STH_agency.206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federation_flag_32` ([image](https://www.stnewhorizons.org/pictures/federation_flag_32.webp))
- **Source file:** `STH_agency_events.txt`

## Description

As promised the temporal portal brings forth a new fleet with one of the 32nd Century's greatest leaders. These fleets will be able to aid us in our war against the Andromedan Invaders.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - Spawn Future Osyraa Fleet: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: Target "united federation of planets"
    - **Every Owned Ship:**
      - Apply modifier **"32nd Century Ship"**
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"32"* is set
      - `_united_federation_of_planets = true`
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"32"* is set
        - `_osyraa = true`
      - Remember this as target *"32"*
      - `_osyraa = true`
      - Transfer ownership to: The root scope
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"osyraa_fleet"* is set
    - Assign leader: Target "32 osyraa"

## Triggered By (1)

Events that fire this event:

- [Heroes from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) (`STH_agency.205`) - via option 4 "Recruit Osyraa."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [Heroes from the Future](https://www.stnewhorizons.org/ai/events/STH_agency.205.md) (`STH_agency.205`)
- depth 11: [Heroes arrive to aid the fight](https://www.stnewhorizons.org/ai/events/STH_agency.209.md) (`STH_agency.209`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
