# The Interstellar Union

- **Type:** Event
- **ID:** `theFederation.1106`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1106](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The Interstellar Union (text key `theFederation.1106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics_isu.txt`

## Description

Developer Note:

The other Union Founders are now a special class of 'Member World' vassal under your nation, which will aid your fleets in times of war.

The Union Council mechanic has now been unlocked. Once every two years the Union Council will allow players to integrate new members or engage in other activities.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Federation Formation"** for 3650 days
- **For every country:**
  - Remove country flag *"considering_isu"*
  - Remove country flag *"wants_isu"*
  - Remove country flag *"not_wants_isu"*
  - Remove country flag *"isu_leader"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `theFederation.1106.a`

## Triggered By (1)

Events that fire this event:

- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1110.md) (`theFederation.1110`) - via option 1 "A closer union."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 19.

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
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md)
- depth 16: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`)
- depth 17: [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md)
- depth 18: [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1110.md) (`theFederation.1110`)
- depth 19: [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1106.md) (`theFederation.1106`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
