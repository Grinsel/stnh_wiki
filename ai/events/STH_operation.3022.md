# STH_operation.3022

- **Type:** Event
- **ID:** `STH_operation.3022`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3022](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3022)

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

- **If the following is true:**
  - **The source:**
    - **Any one of:**
      - **Target:**
        - Is not a Megacorp
      - **The root scope:**
        - **None of the following:**
          - **For any owned planet where:**
            - Corporate Branch Office: **yes**
            - branch_office_owner exists
            - **Branch Office Owner:**
              - Is the same as The source -> Target
- **Then do:**
  - Trigger event [STH_operation.3025](https://www.stnewhorizons.org/ai/events/STH_operation.3025.md)
- **Otherwise:**
  - **Randomly choose one of:**
    - **3:**
      - **Modifier:**
        - `factor = 2`
        - **The root scope:**
          - **Relative Encryption Decryption:**
            - **Target:** from.target
            - Value: more than 1.4
      - **Modifier:**
        - `factor = 3`
        - **The source:**
          - Has Espionage Asset Economy: **yes**
      - **Modifier:**
        - `factor = 2`
        - **The source -> Target:**
          - Has Hostile Espionage Operation Ethics: **no**
      - **Modifier:**
        - `factor = 1.5`
        - **The source -> Target:**
          - Has Closed Borders: Root OR Is at war with The root scope
      - **The source:**
        - Set Espionage Operation Flag: Smooth Exit
    - **3:**
      - **Modifier:**
        - `factor = 0.3`
        - **The source:**
          - Has Espionage Asset Economy: OR Has Espionage Asset Subterfuge: OR Has Espionage Asset Criminal:
      - **Modifier:**
        - `factor = 2`
        - **The source -> Target:**
          - Has Hostile Espionage Operation Ethics: **yes**
      - **Modifier:**
        - `factor = 3`
        - **The source -> Target:**
          - Is a Criminal Syndicate
      - **Modifier:**
        - `factor = 1.5`
        - **The source -> Target:**
          - Has valid civic: **Franchising** OR Has valid civic: **Free Traders**
  - **Pick a random owned planet:**
    - **Where:**
      - Corporate Branch Office: **yes**
      - branch_office_owner exists
      - **Branch Office Owner:**
        - Is the same as The source -> Target
    - Remember this as target *"corp_planet_target"*
    - **Branch Office Owner:**
      - Remember this as target *"office_owner"*
  - Trigger event [STH_operation.3023](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md)

## Triggers (2)

Events this event fires:

- [Remove Criminal Organsation](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md) (`STH_operation.3023`) - from the event's own effects (not a specific option)
- [Operation Canceled](https://www.stnewhorizons.org/ai/events/STH_operation.3025.md) (`STH_operation.3025`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)
- depth 4: [Remove Criminal Organsation](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md) (`STH_operation.3023`)
- depth 5: [`STH_operation.3022`](https://www.stnewhorizons.org/ai/events/STH_operation.3022.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
