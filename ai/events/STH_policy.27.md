# Improve Relations

- **Type:** Event
- **ID:** `STH_policy.27`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.27](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Improve Relations (text key `STH_policy.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Dear \[Root.GetRulerTitle\] \[Root.GetRulerName\] we acknowledge that the relationship between our worlds has reached a low point and we welcome this chance to mend this relationship. The planet \[poorRelationPlanet.GetName\] would make an ideal location to host this conference.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"poorRelation"*
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 0`
      - Is the capital world
  - Remember this as target *"poorRelationPlanet"*

## Options (2)

1. We will arrange the conference.
2. We have changed our mind.

## Option 1 of 2: We will arrange the conference.

Button text key: `STH_policy.27.a`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:PoorRelationPlanet

## Option 2 of 2: We have changed our mind.

Button text key: `STH_policy.27.b`

### Effects

- **FROM:**
  - Apply opinion modifier *"opinion_insult"* towards ROOT

## Triggered By (1)

Events that fire this event:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`) - via option 1 "Accept."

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
- depth 12: [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.27.md) (`STH_policy.27`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
