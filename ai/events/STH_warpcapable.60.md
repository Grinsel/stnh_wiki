# The Barzan Wormhole

- **Type:** Event
- **ID:** `STH_warpcapable.60`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.60](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The Barzan Wormhole (text key `STH_warpcapable.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_barzan_wormhole2` ([image](https://www.stnewhorizons.org/pictures/barzan_wormhole2.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

\[Root.GetRulerTitle\]! The crew of \[barzan_ship.GetName\] have reported back with good news. \[barzan_ship_leader.GetName\] and their crew have secured the entrance to the Barzan Wormhole and confirmed that it leads to the distant \[barzan_wormhole_destination.GetName\]. This new stable means of travel opens up new possibilities and opportunities for \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"barzan_winner"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"barzan_winner"* is set
  - Remember this as target *"barzan_winner_country"*
- **Randomly choose one of:**
  - **33:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"delta_destination_1"* is set
      - Set star flag *"barzan_wormhole_destination"*
      - Remember this globally as target *"barzan_wormhole_destination"*
  - **33:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"delta_destination_2"* is set
      - Set star flag *"barzan_wormhole_destination"*
      - Remember this globally as target *"barzan_wormhole_destination"*
  - **33:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"gamma_destination_1"* is set
      - Set star flag *"barzan_wormhole_destination"*
      - Remember this globally as target *"barzan_wormhole_destination"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"barzan"* is set
  - **Spawn Natural Wormhole:**
    - Bypass Type: Wormhole
    - Random Pos: **no**
    - +200 Orbit Angle
    - -160 Orbit Distance
- **Target "barzan wormhole destination":**
  - **Spawn Natural Wormhole:**
    - Bypass Type: Wormhole
    - Random Pos: **no**
    - +360 Orbit Angle
    - +20 Orbit Distance
  - Link Wormholes: Event Target:Barzan System

## Options (1)

1. A scientific triumph.

## Option 1 of 1: A scientific triumph.

Button text key: `STH_warpcapable.60.a`

### Effects

- Gain Physics Research +350
- **For every country:**
  - **Where:**
    - Has communications with The root scope -> The owner
    - **Not:** Is the same as The root scope -> The owner
  - Trigger event [STH_warpcapable.57](https://www.stnewhorizons.org/ai/events/STH_warpcapable.57.md)
- **For every country:**
  - **Where:**
    - **Any Owned Starbase:**
      - **The star system:**
        - **Distance:**
          - Source: Event Target:Barzan Winner System
          - Min Distance: at least 0
          - Max Distance: at most 150
  - Trigger event [STH_warpcapable.58](https://www.stnewhorizons.org/ai/events/STH_warpcapable.58.md)

### Triggers events

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.57.md) (`STH_warpcapable.57`)
- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.58.md) (`STH_warpcapable.58`)

## Triggered By (1)

Events that fire this event:

- [`STH_warpcapable.59`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.59.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.57.md) (`STH_warpcapable.57`) - from option 1
- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.58.md) (`STH_warpcapable.58`) - from option 1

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
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md)
- depth 13: [Barzan Wormhole secured](https://www.stnewhorizons.org/ai/events/STH_warpcapable.56.md) (`STH_warpcapable.56`)
- depth 14: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.57.md) (`STH_warpcapable.57`)
- depth 15: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.60.md) (`STH_warpcapable.60`) <- **this event**

## Flags set by this event

`barzan_wormhole_destination`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
