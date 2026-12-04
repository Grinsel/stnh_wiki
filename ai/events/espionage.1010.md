# espionage.1010

- **Type:** Event
- **ID:** `espionage.1010`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1010](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1010)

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
  - **90:**
    - Trigger event [espionage.1011](https://www.stnewhorizons.org/ai/events/espionage.1011.md)
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - **Any one of:**
        - **Target "disavowed agent country":**
          - Has valid civic: **Free Haven**
        - **All of:**
          - Is Authoritarian
          - **Target "disavowed agent country":**
            - Is not Authoritarian
        - **The root scope:**
          - **Relative Encryption Decryption:**
            - **Target:** event_target:disavowed_agent_country
            - Value: fewer than 0.75
    - **If the following is true:**
      - **Target "disavowed agent country":**
        - Is Unfriendly: OR Is Militarist OR Is Xenophobe OR Is a Gestalt Consciousness
        - **None of the following:**
          - **Any one of:**
            - **All of:**
              - Has Federation: **yes**
              - **The federation:**
                - Is the same as The root scope -> The federation
            - Has Defensive Pact: Root
            - Is Improving Relations With: Root
    - **Then do:**
      - Trigger event [espionage.1012](https://www.stnewhorizons.org/ai/events/espionage.1012.md)
    - **Otherwise:**
      - Trigger event [espionage.1013](https://www.stnewhorizons.org/ai/events/espionage.1013.md)

## Triggered By (1)

Events that fire this event:

- [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`) - via option 1 "An empty and suspicious threat. Continue to ignore."

## Triggers (3)

Events this event fires:

- [Disavowal Holds](https://www.stnewhorizons.org/ai/events/espionage.1011.md) (`espionage.1011`) - from the event's own effects (not a specific option)
- [Burned Bridges](https://www.stnewhorizons.org/ai/events/espionage.1012.md) (`espionage.1012`) - from the event's own effects (not a specific option)
- [Burned Bridges](https://www.stnewhorizons.org/ai/events/espionage.1013.md) (`espionage.1013`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
- depth 5: [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`)
- depth 6: [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`)
- depth 7: [`espionage.1010`](https://www.stnewhorizons.org/ai/events/espionage.1010.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
