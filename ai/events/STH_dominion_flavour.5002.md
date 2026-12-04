# New Member of the Dominion

- **Type:** Event
- **ID:** `STH_dominion_flavour.5002`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5002](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** New Member of the Dominion (text key `STH_dominion_flavour.5002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The leaders of \[dominionAccessionState.GetName\] have seen the wisdom of joining the mighty Dominion to serve the mighty Founders. This is another fabulous day in the history of the Dominion. As the Jem'Hadar would say, Victory is Life.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Gain Influence +150, Unity +20
- **The source:**
  - **Every Subject:**
    - **Set Subject Of:**
      - Who: None
    - Set country flag *"released_empire_dom"* (5 days)
  - **Set Subject Of:**
    - Who: Root
    - Preset: Dominion Member World
  - Remove country flag *"dominionAccessionState"*
  - Remember this as target *"dominionAccessionState"*
  - Set country flag *"new_dom_member"* (30 days)

## Options (1)

1. Embrace the Founders!

## Option 1 of 1: Embrace the Founders!

Button text key: `STH_dominion_flavour.5002.a`

## Triggered By (2)

Events that fire this event:

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) - via its own effects (not a specific option)
- [Dominion Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) (`STH_dominion_flavour.5004`) - via option 1 "A wise decision."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 12: [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`)
- depth 13: [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)
- depth 14: [New Member of the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) (`STH_dominion_flavour.5002`) <- **this event**

## Flags set by this event

`new_dom_member`, `released_empire_dom`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
