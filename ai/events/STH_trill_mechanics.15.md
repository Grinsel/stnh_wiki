# Recruit a new Symbiont from the Pools

- **Type:** Event
- **ID:** `STH_trill_mechanics.15`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.15](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Recruit a new Symbiont from the Pools (text key `STH_trill_mechanics.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `trillsym_room` ([image](https://www.stnewhorizons.org/pictures/trillsym_room.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

The Symbionts rarely venture from their pools, but when they are ready to join with a host to share their experience and build new memories and lives, they move to the surface and begin the process of selecting an appropriate host to create a new merging.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_republic"* is set
  - **Ruler:**
    - Remember this as target *"TSCleader"*
- Set country flag *"talkingToTSC"*

## Options (3)

1. Recruit a new Symbiont from the Pools.
2. Back.
3. Exit.

## Option 1 of 3: Recruit a new Symbiont from the Pools.

Button text key: `STH_trill_mechanics.15.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- Medium Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_trill_mechanics.16](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.16.md) after 7 days
    - **33:**
      - Trigger event [STH_trill_mechanics.17](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.17.md) after 7 days
    - **33:**
      - Trigger event [STH_trill_mechanics.18](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.18.md) after 7 days

### Triggers events

- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.16.md) (`STH_trill_mechanics.16`)
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.17.md) (`STH_trill_mechanics.17`)
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.18.md) (`STH_trill_mechanics.18`)

## Option 2 of 3: Back.

Button text key: `STH_trill_mechanics.10.y`

### Effects

- Trigger event [STH_trill_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md)

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)

## Option 3 of 3: Exit.

Button text key: `STH_trill_mechanics.10.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToTSC"*

## Triggered By (2)

Events that fire this event:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - via option 3 "Attempt to recruit a Symbiont from the pools."
- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`) - via option 3 "Attempt to recruit a Symbiont from the pools."

## Triggers (4)

Events this event fires:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - from option 2
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.16.md) (`STH_trill_mechanics.16`) - from option 1
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.17.md) (`STH_trill_mechanics.17`) - from option 1
- [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.18.md) (`STH_trill_mechanics.18`) - from option 1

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [Recruit a new Symbiont from the Pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.15.md) (`STH_trill_mechanics.15`) <- **this event**

## Flags set by this event

`talkingToTSC`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
