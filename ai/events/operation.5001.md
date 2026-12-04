# Contact Re-Established

- **Type:** Event
- **ID:** `operation.5001`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5001](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Contact Re-Established (text key `operation.5001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our efforts proved successful - contact with our operatives has been restored. Spymaster \[fromfrom.spynetwork.leader.GetName\] is already working to review the monitoring procedures \[fromfrom.spynetwork.leader.GetHeShe\] \[fromfrom.spynetwork.leader.GetHasHave\] in place for work in the \[fromfrom.target.GetName\].

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> Spynetwork:**
  - +10 Add Spy Network Level
- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

## Triggered By (1)

Events that fire this event:

- [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`) - via option 1 "Find our operatives.", option 3 "Call in our local Asset."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`)
- depth 4: [Contact Re-Established](https://www.stnewhorizons.org/ai/events/operation.5001.md) (`operation.5001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
