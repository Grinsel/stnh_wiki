# The winning bid!

- **Type:** Event
- **ID:** `STH_warpcapable.52`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.52](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The winning bid! (text key `STH_warpcapable.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_barzan_wormhole` ([image](https://www.stnewhorizons.org/pictures/barzan_wormhole.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

After a tense auction process, the Barzan leaders are pleased to announce that we have won the bid and now have first rights to examine this supposed Wormhole and see what mysteries lurk on the other side.

We should send a science expedition to the site provided by the Barzan delegates and attempt to claim the exlusive gateway.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"barzan_winner"*
- **Target "barzan system":**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Barzan Belt
    - Remember this as target *"barzan_belt_object_target"*
  - **Create Ambient Object:**
    - Type: Denorios Belt Anomaly
    - Location: Event Target:Barzan Belt Object Target
  - **Last Created Ambient Object:**
    - Remember this globally as target *"barzan_belt_object"*
    - Set Ambient Object Flag: Barzan Belt Target
  - Destroy Ambient Object: Event Target:Barzan Belt Object Target

## Options (2)

1. Send in a Science Ship.
2. It is not worth the risk.

## Option 1 of 2: Send in a Science Ship.

Button text key: `STH_warpcapable.52.a`

### Effects

- **Enable special project:**
  - Name: Barzan Wormhole
  - Owner: Root
  - Location: Event Target:Barzan Belt Object

## Option 2 of 2: It is not worth the risk.

Button text key: `STH_warpcapable.52.b`

## Triggered By (1)

Events that fire this event:

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) (`STH_warpcapable.51`) - via option 1 "Bid Low.", option 2 "Bid Medium.", option 3 "Bid High."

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
- depth 12: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) (`STH_warpcapable.51`)
- depth 13: [The winning bid!](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) (`STH_warpcapable.52`) <- **this event**

## Flags set by this event

`barzan_belt_target`, `barzan_winner`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
