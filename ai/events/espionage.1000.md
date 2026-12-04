# espionage.1000

- **Type:** Event
- **ID:** `espionage.1000`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1000](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_espionage_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a regular empire
- Is player-controlled
- **For any playable country where:**
  - Country flag *"espionage_operation_targeted_by"* is set
  - *@root = true*
  - Is not homicidal
  - Is not a Gestalt Consciousness
- **Not:** Event chain *"operative_resurfaces_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Playable Country:**
  - **Where:**
    - Country flag *"espionage_operation_targeted_by"* is set
    - *@root = true*
    - Is not homicidal
    - Is not a Gestalt Consciousness
  - Remember this as target *"disavowed_agent_country"*
- Trigger event [espionage.1001](https://www.stnewhorizons.org/ai/events/espionage.1001.md) after 360 days

## Triggered By (1)

Events that fire this event:

- [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
