# STH_operation.2574

- **Type:** Event
- **ID:** `STH_operation.2574`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2574](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2574)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_operation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **3:**
    - **Modifier:**
      - `factor = 1.5`
      - **The root scope:**
        - **Relative Encryption Decryption:**
          - **Target:** from.target
          - Value: more than 1.4
    - **Modifier:**
      - `factor = 2`
      - Has adopted tradition **Information Security**
    - **Modifier:**
      - `factor = 2`
      - Counter Espionage Operation Disguise Disadvantage: **yes**
    - **Modifier:**
      - `factor = 1.5`
      - **Any Espionage Operation:**
        - **The owner:**
          - Is the same as Target "target country"
        - **Target:**
          - Is the same as ROOT
        - Has Espionage Category: Sabotage OR Has Espionage Category: Provocation
    - **The source:**
      - Set Espionage Operation Flag: Smooth Exit
  - **3:**
    - **Modifier:**
      - `factor = 0.3`
      - **The source:**
        - Has Espionage Asset Government: OR Has Espionage Asset Subterfuge: OR Has Espionage Asset Criminal:
- Trigger event [STH_operation.2575](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) after 3 days

## Triggers (1)

Events this event fires:

- [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`)
- depth 4: [`STH_operation.2574`](https://www.stnewhorizons.org/ai/events/STH_operation.2574.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
