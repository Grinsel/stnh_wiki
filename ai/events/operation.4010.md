# \[crisis_beacon_crisis_fleet.GetName\] on Course for \[root.capital_scope.GetName\]

- **Type:** Event
- **ID:** `operation.4010`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.4010](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.4010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** \[crisis_beacon_crisis_fleet.GetName\] on Course for \[root.capital_scope.GetName\] (text key `operation.4010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:crisis_beacon_crisis_system`
- **Picture:** `GFX_evt_unidentified_ship` ([image](https://www.stnewhorizons.org/pictures/unidentified_ship.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

We detect a hostile presence from the \[crisis_beacon_crisis_country.GetName\], heading straight for our capital, \[crisis_beacon_target_capital.GetName\]! Strange energy waves have burst out from the vicinity of \[crisis_beacon_crisis_system.GetName\], their assumed origin.

We had just begun the work of analyzing this phenomenon when energy signatures in the region abruptly changed. All signs suggest this means a sudden change of fleet movements. Furthermore, at least one of those energy signatures looks to belong to an empire other than the \[crisis_beacon_crisis_country.GetName\]. Whoever they are, they appear to be the cause of this behavior. We suspect this to be provocative action by one of our galactic rivals.

## Options (1)

1. Battlestations!

## Option 1 of 1: Battlestations!

Button text key: `BATTLESTATIONS`

## Triggered By (1)

Events that fire this event:

- [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`)
- depth 1: [`operation.4006`](https://www.stnewhorizons.org/ai/events/operation.4006.md)
- depth 1: [\[crisis_beacon_crisis_fleet.GetName\] on Course for \[root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/operation.4010.md) (`operation.4010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
