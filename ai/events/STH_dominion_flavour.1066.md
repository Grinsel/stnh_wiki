# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1066`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1066](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1066)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1066.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Great Link's contemplations have borne fruit, as new shapes and intertwined shifted bodies have unveiled new ways to produce luxuries.

## Options (1)

1. Luxuries increased.

## Option 1 of 1: Luxuries increased.

Button text key: `STH_dominion_flavour.1066.a`

**Tooltip:** *Changeling pops will produce additional Luxuries for a short time.* (key `STH_dominion_flavour.1066.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Set country flag *"changling_now_produce_luxuries"* (360 days)

### Flags set

`changling_now_produce_luxuries`

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md) (`STH_dominion_flavour.1060`) - via option 1 "Excellent."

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
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md) (`STH_dominion_flavour.1060`)
- depth 13: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1066.md) (`STH_dominion_flavour.1066`) <- **this event**

## Flags set by this event

`changling_now_produce_luxuries`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
