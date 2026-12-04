# Improve Relations

- **Type:** Event
- **ID:** `STH_policy.28`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.28](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Improve Relations (text key `STH_policy.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we see no need to change the current relationship between our worlds and suggest you focus your attention elsewhere, should you run the risk of further provoking our annoyance.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"poorRelation"*

## Options (1)

1. Disappointing.

## Option 1 of 1: Disappointing.

Button text key: `STH_policy.28.a`

### Effects

- Apply opinion modifier *"opinion_insult"* towards FROM

## Triggered By (2)

Events that fire this event:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`) - via option 2 "Reject."
- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`) - via option 2 "Reject."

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
- depth 10: [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`)
- depth 11: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`)
- depth 12: [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.28.md) (`STH_policy.28`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
