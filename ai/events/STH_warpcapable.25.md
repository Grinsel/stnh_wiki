# Risan Shore Leave

- **Type:** Event
- **ID:** `STH_warpcapable.25`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.25](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Risan Shore Leave (text key `STH_warpcapable.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_risa` ([image](https://www.stnewhorizons.org/pictures/risa_paradise.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Designated as a 'pleasure planet', Risa was an inhabited planet orbiting the primary Risa, originally a dismal, rain-soaked, and geologically unstable planet covered with vast jungles and plagued by violent earthquakes. However, the planet was transformed by the native Risians with a technologically sophisticated weather control system created the perfect paradise and an ideal location for shore leave. The Risans have offered one of our ships and crew some rest and relaxation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"risian_hedony"* is set
  - **The capital planet:**
    - Remember this as target *"risa_shore_leave"*

## Options (2)

1. Time for shore leave.
2. Not right now.

## Option 1 of 2: Time for shore leave.

Button text key: `STH_warpcapable.25.a`

### Effects

- Set country flag *"warpcapable_risa_cooldown"* (800 days)
- **Enable special project:**
  - Name: A Risan Shore Leave
  - Location: Event Target:Risa Shore Leave
  - Owner: Root
- **Enable special project:**
  - Name: A Risan Shore Leave
  - Location: Event Target:Risa Shore Leave
  - Owner: Root
- **Enable special project:**
  - Name: A Risan Shore Leave
  - Location: Event Target:Risa Shore Leave
  - Owner: Root

### Flags set

`warpcapable_risa_cooldown`

## Option 2 of 2: Not right now.

Button text key: `STH_warpcapable.17.c`

## Triggered By (1)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 16 "Can we request shore leave?"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [Risan Shore Leave](https://www.stnewhorizons.org/ai/events/STH_warpcapable.25.md) (`STH_warpcapable.25`) <- **this event**

## Flags set by this event

`warpcapable_risa_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
