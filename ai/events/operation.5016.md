# Multi-Phasic Force Fields

- **Type:** Event
- **ID:** `operation.5016`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5016](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Multi-Phasic Force Fields (text key `operation.5016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

We have lost all contact with our operatives assigned to Operation \[fromfrom.GetName\] in the \[fromfrom.target.GetName\]. Whether by our target's cunning design, or simply an unlucky coincidence for us, \[fromfrom.target.GetAdj\] shielding technology has proven a worthy adversary us.

It is possible the \[fromfrom.target.GetSpeciesName\] may gain from this incident. Although our \[GetOperativesLowerPlural\] may operate semi-autonomously, without our presence they are still far more vulnerable to enemy capture.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**
- ***Behind the scenes:***
  - **If the following is true:**
    - Requires Nemesis DLC
    - **The source's source -> Target:**
      - Has Spynetwork: **yes**
      - **Any Spynetwork:**
        - **The owner:**
          - Is the same as The previous scope
        - **Target:**
          - Is the same as The root scope
  - **Then do:**
    - **The source's source -> Target:**
      - Trigger event [espionage.1040](https://www.stnewhorizons.org/ai/events/espionage.1040.md)

## Triggered By (1)

Events that fire this event:

- [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5015.md) (`operation.5015`) - via option 1 "We shall have to try and adapt."

## Triggers (1)

Events this event fires:

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5016.md) (`operation.5016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
