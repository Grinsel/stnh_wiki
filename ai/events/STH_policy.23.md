# War Support

- **Type:** Event
- **ID:** `STH_policy.23`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.23](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** War Support (text key `STH_policy.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_politics1` ([image](https://www.stnewhorizons.org/pictures/politics1.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

The \[From.GetName\] has issued a condemnation of the \[FromFrom.GetName\] and their conflict against us to the wider galactic community, calling for a swift end to the \[FromFrom.GetSpeciesAdj\] aggression.

## Options (1)

1. Their support is appreciated.

## Option 1 of 1: Their support is appreciated.

Button text key: `STH_policy.23.a`

### Effects

- Apply opinion modifier *"opinion_small_boost"* towards The source

## Triggered By (1)

Events that fire this event:

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`) - via option 1 "Condemn the \[From.GetName\].", option 2 "Condemn the \[FromFrom.GetName\]."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 10: [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)
- depth 11: [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`)
- depth 12: [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.23.md) (`STH_policy.23`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
