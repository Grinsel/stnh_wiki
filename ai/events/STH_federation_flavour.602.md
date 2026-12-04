# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.602`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.602](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.602)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.602.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

After a long time in the depths of space, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has begun to find it hard to recall \[Root.Leader.GetHerHis\] original purpose. The lives of the crew of \[Root.GetFleetName\] have become rote and routine.

Others might aim for this model of efficiency, but for Starfleet, the morale and well-being of a crew are paramount.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has started to consider organising crew activities to provide a break from the mundane.

## Trigger Conditions

The event can only fire if:

- The leader exists
- **The leader:**
  - Leader Class: Scientist

## Options (2)

1. A worthwhile initiative.
2. Not now.

## Option 1 of 2: A worthwhile initiative.

Button text key: `STH_federation_flavour.602.a`

### Effects

- ***Behind the scenes:***
  - **Enable special project:**
    - Name: Shipboard Activities
    - Location: Root
    - Owner: This

## Option 2 of 2: Not now.

Button text key: `STH_federation_flavour.602.b`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_flavour.600`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.600.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_flavour.600`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.600.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.600`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.600.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.602.md) (`STH_federation_flavour.602`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
