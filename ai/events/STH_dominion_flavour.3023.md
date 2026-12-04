# Requisitioned Fleet Arrives

- **Type:** Event
- **ID:** `STH_dominion_flavour.3023`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3023](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Requisitioned Fleet Arrives (text key `STH_dominion_flavour.3023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.capital_scope`
- **Picture:** `sth_GFX_evt_jemHadarFighter3` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter3.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

High above the surface of \[MemberCapital.GetName\], the capital planet of the \[From.GetName\], the overworked workers of the Imperial shipyards have finished the emergency requisition authorised by the Dominion government. The breakneck pace of the project claimed the lives of several workers due to accidents, postponed existing orders, and greatly disrupted the local economy. Still, few dared to voice any dissent - a shining new fleet of Jem'Hadar warships is now ready for use.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> The capital planet:**
  - Remember this as target *"MemberCapital"*
- **The source:**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - Set Location: From.Capital Scope
      - **Repeat while:**
        - `count = 3`
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Patrol Frigate
          - Graphical Culture: Root
          - Prefix: **no**
        - **The newly created ship:**
          - Apply Era Buff: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Destroyer
        - Graphical Culture: Root
        - Prefix: **no**
      - **The newly created ship:**
        - Apply Era Buff: **yes**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Cruiser
        - Graphical Culture: Root
        - Prefix: **no**
      - **The newly created ship:**
        - Apply Era Buff: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_dominion_flavour.3023.a`

## Triggered By (1)

Events that fire this event:

- [Naval Provisions](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md) (`STH_dominion_flavour.3020`) - via option 3 "Commission a Large Fleet."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)
- depth 13: [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)
- depth 14: [Naval Provisions](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md) (`STH_dominion_flavour.3020`)
- depth 15: [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3023.md) (`STH_dominion_flavour.3023`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
