# sth_voth_great_journey.12

- **Type:** Event
- **ID:** `sth_voth_great_journey.12`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.12](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_great_journey` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_nomad_events.txt`

## Trigger Conditions

The event can only fire if:

- Has origin **The Great Journey**
- Is Nomadic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DEBUG: delayed Voth Arkship colony setup reached"*
- **Every Owned Colony:**
  - **Where:**
    - Planet class is **Arkship**
    - **The owner:**
      - Country flag *"voth_theocracy"* is set
  - Sth Voth Great Journey Setup City Ship Colony: **yes**
- **Random Owned Colony:**
  - **Where:**
    - Planet class is **Arkship**
    - Has Carrier Flag: Voth City Ship OR Planet flag *"voth_city_ship"* is set
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: The root scope
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Starbase (Level I)
        - Module: Shipyard
        - Owner: Root
- **If the following is true:**
  - **None of the following:**
    - **Any Owned Colony:**
      - Planet class is **Arkship**
      - Has Carrier Flag: Voth City Ship OR Planet flag *"voth_city_ship"* is set
      - **Any Owned Pop Group:**
        - Pop Group Size: more than 0
- **Then do:**
  - *Log: "VOTH DEBUG: delayed Voth Arkship colony setup found no populated pc_ark colony"*

## Triggered By (3)

Events that fire this event:

- [`sth_voth_great_journey.11`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.11.md) - via its own effects (not a specific option)
- [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md) - via its own effects (not a specific option)
- [`sth_voth_great_journey.21`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.21.md) - via its own effects (not a specific option)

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)
- depth 11: [`sth_voth_great_journey.12`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
