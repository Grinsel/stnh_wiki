# operation.4006

- **Type:** Event
- **ID:** `operation.4006`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.4006](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.4006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_operations_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "crisis beacon crisis country":**
  - Remove country flag *"crisis_beacon_from"*
  - *@root = true*

## Triggered By (1)

Events that fire this event:

- [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The \[crisis_beacon_crisis_country.GetName\], Hooked](https://www.stnewhorizons.org/ai/events/operation.4005.md) (`operation.4005`)
- depth 1: [`operation.4006`](https://www.stnewhorizons.org/ai/events/operation.4006.md) <- **this event**
- depth 1: [\[crisis_beacon_crisis_fleet.GetName\] on Course for \[root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/operation.4010.md) (`operation.4010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
