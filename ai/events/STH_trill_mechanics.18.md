# A Symbiont has emerged from the pools

- **Type:** Event
- **ID:** `STH_trill_mechanics.18`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.18](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** A Symbiont has emerged from the pools (text key `STH_trill_mechanics.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trill` ([image](https://www.stnewhorizons.org/pictures/trill.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

The Symbionts have finished conveining and the \[symbiont_1.GetName\] Symbiont has emerged ready to find a new host and make new memories. The Symbiont will remain in the pool with its kin until it is ready to take a host.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Symbionts Exist: **yes**
- **Create a new leader:**
  - Name:
  - Species: Event Target:SymbiontSpecies
  - Class: Official
  - +4 Skill
  - Event Leader: **yes**
  - Skip Background Generation: **yes**
  - Can Manually Change Location: **no**
  - Hide Leader: **yes**
  - **Traits:**
    - Trait: Trill Symbiont
  - **Effect:**
    - Remember this as target *"symbiont_1"*
    - Set leader flag *"trill_unjoined_sym"*

## Options (1)

1. Welcome new Symbiont.

## Option 1 of 1: Welcome new Symbiont.

Button text key: `STH_trill_mechanics.16.a`

### Effects

- **The root scope:**
  - Set variable *"trill_symbiont_count"* = 1
- Set country flag *"trill_recruit_cooldown"* (600 days)
- Trigger event [STH_trill_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md)

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)

### Flags set

`trill_recruit_cooldown`

## Triggered By (1)

Events that fire this event:

- [Recruit a new Symbiont from the Pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.15.md) (`STH_trill_mechanics.15`) - via option 1 "Recruit a new Symbiont from the Pools."

## Triggers (1)

Events this event fires:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - from option 1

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
- depth 10: [A Symbiont has emerged from the pools](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.18.md) (`STH_trill_mechanics.18`) <- **this event**

## Flags set by this event

`trill_recruit_cooldown`, `trill_unjoined_sym`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
