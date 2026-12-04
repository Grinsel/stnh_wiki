# Operation Canceled

- **Type:** Event
- **ID:** `STH_operation.3025`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3025](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operation Canceled (text key `STH_operation.3025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Due to the changing situation in the \[fromfrom.target.GetName\], our agents are unable to complete their objective. Spymaster \[fromfrom.spynetwork.leader.GetName\] has shut down our operation, and has reassigned our agents elsewhere.

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**
- Destroy Espionage Operation: Fromfrom

## Triggered By (1)

Events that fire this event:

- [`STH_operation.3022`](https://www.stnewhorizons.org/ai/events/STH_operation.3022.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)
- depth 4: [Remove Criminal Organsation](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md) (`STH_operation.3023`)
- depth 5: [`STH_operation.3022`](https://www.stnewhorizons.org/ai/events/STH_operation.3022.md)
- depth 6: [Operation Canceled](https://www.stnewhorizons.org/ai/events/STH_operation.3025.md) (`STH_operation.3025`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
