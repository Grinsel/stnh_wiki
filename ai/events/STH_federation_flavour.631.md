# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.631`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.631](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.631)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.631.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_baseball2` ([image](https://www.stnewhorizons.org/pictures/baseball2.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The \[Root.GetFleetName\] has defeated the \[baseballCompetitorShip.GetName\] team in a closely fought baseball tournament.

Proud of their achievement, the crew have considered organising the team to play more frequently in future.

## Description variant 2 of 3

The \[Root.GetFleetName\] has defeated the \[baseballCompetitorPlanet.GetName\] team in a closely fought baseball tournament.

Proud of their achievement, the crew have considered organising the team to play more frequently in future.

## Description variant 3 of 3

The \[Root.GetFleetName\]'s Science department has defeated the other ship's teams in a closely fought baseball tournament.

Proud of their achievement, the crew have considered organising to play more frequently in future.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_federation_flavour.631.a`

### Effects

- **The owner:**
  - Colossal Fixed Unity Reward: **yes**
- **The leader:**
  - +250 Add Experience

## Triggered By (1)

Events that fire this event:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.630.md) (`STH_federation_flavour.630`) - via option 1 "Healthy competition."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.630.md) (`STH_federation_flavour.630`)
- depth 2: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.631.md) (`STH_federation_flavour.631`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
