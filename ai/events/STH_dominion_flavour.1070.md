# STH_dominion_flavour.1070

- **Type:** Event
- **ID:** `STH_dominion_flavour.1070`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1070](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1070)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROMFROM:**
  - The leader exists
  - **The leader:**
    - Leader flag *"changeling_infiltrator_for:@FromFromFrom.Owner"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> The owner:**
  - Remember this as target *"friendlyCountry"*
- **The source's source:**
  - Remember this as target *"friendlyFleet"*
- **The source (3rd level) -> The owner:**
  - Remember this as target *"enemyCountry"*
- **The source (3rd level):**
  - Remember this as target *"enemyFleet"*
- **Randomly choose one of:**
  - **40:**
    - Trigger event [STH_dominion_flavour.1071](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1071.md)
    - **FROM:**
      - Trigger event [STH_dominion_flavour.1072](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1072.md)
  - **30:**
    - Trigger event [STH_dominion_flavour.1073](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1073.md)
    - **FROM:**
      - Trigger event [STH_dominion_flavour.1074](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1074.md)
  - **30:**
    - **FROM:**
      - Trigger event [STH_dominion_flavour.1075](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1075.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

## Triggers (5)

Events this event fires:

- [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1071.md) (`STH_dominion_flavour.1071`) - from the event's own effects (not a specific option)
- [Exfiltrated Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1072.md) (`STH_dominion_flavour.1072`) - from the event's own effects (not a specific option)
- [Damaged Ships](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1073.md) (`STH_dominion_flavour.1073`) - from the event's own effects (not a specific option)
- [Successful Sabotage](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1074.md) (`STH_dominion_flavour.1074`) - from the event's own effects (not a specific option)
- [Fleet Incoordination](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1075.md) (`STH_dominion_flavour.1075`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_dominion_flavour.1070`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1070.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.1070`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1070.md) <- **this event**
- depth 1: [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1071.md) (`STH_dominion_flavour.1071`)
- depth 1: [Exfiltrated Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1072.md) (`STH_dominion_flavour.1072`)
- depth 1: [Damaged Ships](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1073.md) (`STH_dominion_flavour.1073`)
- depth 1: [Successful Sabotage](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1074.md) (`STH_dominion_flavour.1074`)
- depth 1: [Fleet Incoordination](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1075.md) (`STH_dominion_flavour.1075`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
