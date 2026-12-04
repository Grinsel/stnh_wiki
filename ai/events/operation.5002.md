# Contact Confirmed Lost

- **Type:** Event
- **ID:** `operation.5002`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5002](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Contact Confirmed Lost (text key `operation.5002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_spymaster` ([image](https://www.stnewhorizons.org/pictures/spymaster.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Despite our best efforts, we cannot restore contact with our operatives in the \[fromfrom.target.GetName\]. Spymaster \[fromfrom.spynetwork.leader.GetName\] has ordered a review of monitoring procedures for our Spy Network there; it is possible the \[fromfrom.target.GetAdj\] have more sophisticated Encryption than we had thought.

Meanwhile, Operation \[fromfrom.GetName\] will resume at a reduced capacity while we recoup our losses.

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The source's source -> Spynetwork:**
  - -5 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`) - via option 1 "Find our operatives."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`)
- depth 4: [Contact Confirmed Lost](https://www.stnewhorizons.org/ai/events/operation.5002.md) (`operation.5002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
