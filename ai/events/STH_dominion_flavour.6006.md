# A tribute to the Founders

- **Type:** Event
- **ID:** `STH_dominion_flavour.6006`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6006](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** A tribute to the Founders (text key `STH_dominion_flavour.6006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.capital_scope`
- **Picture:** `sth_GFX_evt_jemHadarFighter3` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter3.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

High above the surface of \[member_capital_world.GetName\], the capital planet of the \[dominion_member_tribute_shipbuilder.GetName\], the finishing touches are made to the new completed Dominion warships, fashioned from the best resouces from \[dominion_member_tribute_shipbuilder.GetName\] and presented to the Dominion in thanks for the protection provided.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_member_tribute_shipbuilder"* is set
  - **The capital planet:**
    - Remember this as target *"member_capital_world"*
    - **Create a new fleet:**
      - **Effect:**
        - Transfer ownership to: Target "the dominion"
        - Set Location: Event Target:Member Capital World
        - **Repeat while:**
          - `count = 3`
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Patrol Frigate
            - Graphical Culture: Dominion 01
            - Prefix: **no**
          - **The newly created ship:**
            - Apply Era Buff: **yes**
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Cruiser
          - Graphical Culture: Dominion 01
          - Prefix: **no**
        - **The newly created ship:**
          - Apply Era Buff: **yes**
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Destroyer
          - Graphical Culture: Dominion 01
          - Prefix: **no**
        - **The newly created ship:**
          - Apply Era Buff: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_dominion_flavour.3022.a`

## Triggered By (2)

Events that fire this event:

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`) - via option 4 "Build them a fleet of warships."
- [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md)
- depth 1: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`)
- depth 2: [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)
- depth 2: [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md)
- depth 2: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`) <- **this event**
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
