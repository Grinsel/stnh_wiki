# \[From.GetName\] - \[FromFrom.GetName\] Neutral Zone Established

- **Type:** Event
- **ID:** `theFederation.155`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.155](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[From.GetName\] - \[FromFrom.GetName\] Neutral Zone Established (text key `theFederation.155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The \[From.GetName\] and \[FromFrom.GetName\] have agreed to establish a Neutral Zone in order to de-escalate the risk of military confrontation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Fromfromfrom

## Options (2)

1. Understood.
2. Excellent.

## Option 1 of 2: Understood.

Button text key: `theFederation.155.a`

## Option 2 of 2: Excellent.

Button text key: `theFederation.155.b`

### Effects

- **Exclusive Trigger:**
  - Is the same as From OR Is the same as FromFrom

## Triggered By (7)

Events that fire this event:

- [`STH_war_story.100`](https://www.stnewhorizons.org/ai/events/STH_war_story.100.md) - via its own effects (not a specific option)
- [`STH_war_story.102`](https://www.stnewhorizons.org/ai/events/STH_war_story.102.md) - via its own effects (not a specific option)
- [`STH_war_story.103`](https://www.stnewhorizons.org/ai/events/STH_war_story.103.md) - via its own effects (not a specific option)
- [`STH_war_story.104`](https://www.stnewhorizons.org/ai/events/STH_war_story.104.md) - via its own effects (not a specific option)
- [`theFederation.160`](https://www.stnewhorizons.org/ai/events/theFederation.160.md) - via its own effects (not a specific option)
- [`theFederation.161`](https://www.stnewhorizons.org/ai/events/theFederation.161.md) - via its own effects (not a specific option)
- [`theFederation.162`](https://www.stnewhorizons.org/ai/events/theFederation.162.md) - via its own effects (not a specific option)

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.152.md) (`theFederation.152`)
- depth 13: [`theFederation.160`](https://www.stnewhorizons.org/ai/events/theFederation.160.md)
- depth 14: [\[From.GetName\] - \[FromFrom.GetName\] Neutral Zone Established](https://www.stnewhorizons.org/ai/events/theFederation.155.md) (`theFederation.155`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
