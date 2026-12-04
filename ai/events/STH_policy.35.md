# Diplomatic Response

- **Type:** Event
- **ID:** `STH_policy.35`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.35](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Diplomatic Response (text key `STH_policy.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we are willing to accept your offer to meet and discuss our ongoing hostilities, we agree to your location on \[poorRivalPlanet.GetName\] and will send an envoy to meet with your delegation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"poorRival"*
- **Random Owned Megastructure:**
  - **Where:**
    - Is Megastructure Type: Galactic Forum OR Is Megastructure Type: Galactic Forum II
  - Remember this as target *"poorRivalPlanet"*

## Options (2)

1. We look forward to it.
2. We no longer support this meeting.

## Option 1 of 2: We look forward to it.

Button text key: `STH_policy.35.a`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:PoorRivalPlanet

## Option 2 of 2: We no longer support this meeting.

Button text key: `STH_policy.35.b`

### Effects

- **FROM:**
  - Apply opinion modifier *"opinion_insult"* towards ROOT

## Triggered By (1)

Events that fire this event:

- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`) - via option 1 "Accept."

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
- depth 10: [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`)
- depth 11: [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`)
- depth 12: [Diplomatic Response](https://www.stnewhorizons.org/ai/events/STH_policy.35.md) (`STH_policy.35`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
