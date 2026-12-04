# Missing \[Root.GetCaptainTitle\]

- **Type:** Event
- **ID:** `STH_dominion_flavour.1071`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1071](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1071)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Missing \[Root.GetCaptainTitle\] (text key `STH_dominion_flavour.1071.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

\[Root.GetCaptainTitle\] \[FromFrom.Leader.GetName\] has gone missing from \[FromFrom.Leader.GetHerHis\] post in the \[FromFrom.GetName\] minutes before the fleet engaged the \[From.GetName\]. To make matters worse, several kiloquads of ship schematics appear to have been downloaded and deleted from the fleet's archives.

## Trigger Conditions

The event can only fire if:

- FROMFROM exists
- **FROMFROM:**
  - The leader exists

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_dominion_flavour.1071.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.1070`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1070.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_dominion_flavour.1070`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1070.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.1070`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1070.md)
- depth 1: [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1071.md) (`STH_dominion_flavour.1071`) <- **this event**
- depth 1: [Exfiltrated Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1072.md) (`STH_dominion_flavour.1072`)
- depth 1: [Damaged Ships](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1073.md) (`STH_dominion_flavour.1073`)
- depth 1: [Successful Sabotage](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1074.md) (`STH_dominion_flavour.1074`)
- depth 1: [Fleet Incoordination](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1075.md) (`STH_dominion_flavour.1075`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
