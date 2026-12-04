# operation.1025

- **Type:** Event
- **ID:** `operation.1025`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1025](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_operations_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Has Espionage Operation Flag: Steal Tech Theft
- **Then do:**
  - **Randomly choose one of:**
    - **3:**
      - **Modifier:**
        - `factor = 1.5`
        - **The root scope:**
          - **Relative Encryption Decryption:**
            - **Target:** from.target
            - Value: more than 1.3
      - **The source:**
        - Set Espionage Operation Flag: Smooth Exit
    - **2:**
      - **Modifier:**
        - `factor = 2`
        - Espionage Operation Disguise Disadvantage: **yes**
      - **Modifier:**
        - `factor = 0.3`
        - **The source:**
          - Has Espionage Asset Technology: OR Has Espionage Asset Subterfuge: OR Has Espionage Asset Criminal:
- **Otherwise:**
  - **Randomly choose one of:**
    - **3:**
      - **Modifier:**
        - `factor = 1.5`
        - **The root scope:**
          - **Relative Encryption Decryption:**
            - **Target:** from.target
            - Value: more than 1.5
      - **The source:**
        - Set Espionage Operation Flag: Smooth Exit
    - **1:**
      - **Modifier:**
        - `factor = 2`
        - Espionage Operation Disguise Disadvantage: **yes**
      - **Modifier:**
        - `factor = 0.3`
        - **The source:**
          - Has Espionage Asset Technology: OR Has Espionage Asset Subterfuge:
- Trigger event [operation.1026](https://www.stnewhorizons.org/ai/events/operation.1026.md) after 3 days

## Triggers (1)

Events this event fires:

- [\[fromfrom.target.GetAdj\] Research Secured](https://www.stnewhorizons.org/ai/events/operation.1026.md) (`operation.1026`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md) <- **this event**
- depth 1: [\[fromfrom.target.GetAdj\] Research Secured](https://www.stnewhorizons.org/ai/events/operation.1026.md) (`operation.1026`)
- depth 2: [Research Sabotaged!](https://www.stnewhorizons.org/ai/events/operation.1030.md) (`operation.1030`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
