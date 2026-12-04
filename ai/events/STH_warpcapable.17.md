# The Caves of Mak'ala

- **Type:** Event
- **ID:** `STH_warpcapable.17`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.17](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The Caves of Mak'ala (text key `STH_warpcapable.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trill` ([image](https://www.stnewhorizons.org/pictures/trill.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

The Caves of Mak'ala were a series of interconnecting underground caves on Trill. Deep within these caves were kilometers of interconnecting pools of a milk-like substance which was the natural environment of the Trill symbionts. An invitation to visit the caves from the Guardians, a group of unjoined Trill who had devoted their lives to making sure the pools were perfect for the symbionts, is a great privilege.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_republic"* is set
  - **The capital planet:**
    - Remember this as target *"trill_caves_visit"*

## Options (3)

1. Plan the visit to the caves.
2. Decline the invitation.
3. Not right now.

## Option 1 of 3: Plan the visit to the caves.

Button text key: `STH_warpcapable.17.a`

### Effects

- Set country flag *"warpcapable_trill_start"*
- **Enable special project:**
  - Name: Expedition to The Caves of Mak'ala
  - Location: Event Target:Trill Caves Visit
  - Owner: Root

### Flags set

`warpcapable_trill_start`

## Option 2 of 3: Decline the invitation.

Button text key: `STH_warpcapable.17.b`

### Effects

- Set country flag *"warpcapable_trill_start"*

### Flags set

`warpcapable_trill_start`

## Option 3 of 3: Not right now.

Button text key: `STH_warpcapable.17.c`

## Triggered By (1)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 17 "The Caves of Mak'ala."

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
- depth 13: [The Caves of Mak'ala](https://www.stnewhorizons.org/ai/events/STH_warpcapable.17.md) (`STH_warpcapable.17`) <- **this event**

## Flags set by this event

`warpcapable_trill_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
