# \[FromFromFrom.GetName\] Renewed

- **Type:** Event
- **ID:** `theFederation.175`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.175](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.175)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[FromFromFrom.GetName\] Renewed (text key `theFederation.175.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The \[From.GetName\] and \[FromFrom.GetName\] have agreed to renew the treaty establishing the \[FromFromFrom.GetName\] in order to de-escalate the risk of military confrontation.

The terms of the treaty will now expire in \[FromFromFrom.neutralZoneDurationYears\] years.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: FromFromFrom

## Options (2)

1. Understood.
2. Excellent.

## Option 1 of 2: Understood.

Button text key: `theFederation.175.a`

## Option 2 of 2: Excellent.

Button text key: `theFederation.175.b`

### Effects

- **Exclusive Trigger:**
  - Is the same as From OR Is the same as FromFrom

## Triggered By (3)

Events that fire this event:

- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.172.md) (`theFederation.172`) - via option 1 "Accept the proposal."
- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.173.md) (`theFederation.173`) - via option 1 "Accept the proposal."
- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.174.md) (`theFederation.174`) - via option 1 "Accept the proposal."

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`)
- depth 12: [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.172.md) (`theFederation.172`)
- depth 13: [\[FromFromFrom.GetName\] Renewed](https://www.stnewhorizons.org/ai/events/theFederation.175.md) (`theFederation.175`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
