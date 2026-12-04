# espionage.1020

- **Type:** Event
- **ID:** `espionage.1020`
- **Listed in:** [Events > espionage](groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1020](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1020)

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

- Target "disavowed agent country" exists
- Event chain *"operative_resurfaces_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 0`
      - Nemesis DLC not installed
    - Trigger event [espionage.1021](espionage.1021.md)
  - **20:**
    - **Modifier:**
      - `factor = 2`
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** event_target:disavowed_agent_country
          - Value: more than 1.1
    - Trigger event [espionage.1017](espionage.1017.md)
  - **20:**
    - **Modifier:**
      - `factor = 2`
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** event_target:disavowed_agent_country
          - Value: fewer than 0.8
    - Trigger event [espionage.1022](espionage.1022.md)

## Triggered By (2)

Events that fire this event:

- [An Operative Resurfaces](espionage.1001.md) (`espionage.1001`) - via option 2 "Ready an extraction team."
- [An Insistent Former Operative](espionage.1005.md) (`espionage.1005`) - via option 2 "Fine. Ready an extraction team."

## Triggers (3)

Events this event fires:

- [The Phantom Operative](espionage.1017.md) (`espionage.1017`) - from the event's own effects (not a specific option)
- [Disavowed Operative Returned](espionage.1021.md) (`espionage.1021`) - from the event's own effects (not a specific option)
- [It's a Ploy!](espionage.1022.md) (`espionage.1022`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](espionage.2.md)
- depth 4: [`espionage.1000`](espionage.1000.md)
- depth 5: [An Operative Resurfaces](espionage.1001.md) (`espionage.1001`)
- depth 6: [`espionage.1020`](espionage.1020.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
