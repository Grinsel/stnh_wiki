# operation.6204

- **Type:** Event
- **ID:** `operation.6204`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6204](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_operations_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "target country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "target country":**
    - **Not:** Country flag *"target_of_operation_arm_privateers"* is set
- **Then do:**
  - **Target "target country":**
    - **If the following is true:**
      - **Any Owned Starbase:**
        - Has Starbase Size: Outpost
    - **Then do:**
      - **Random Owned Starbase:**
        - **Where:**
          - Has Starbase Size: Outpost
        - **The star system:**
          - Remember this as target *"privateer_system"*
          - Create Pirate Country: **yes**
          - Create Pirate Fleet: **yes**
    - **Otherwise:**
      - **Random System Within Border:**
        - Remember this as target *"privateer_system"*
        - Create Pirate Country: **yes**
        - Create Pirate Fleet: **yes**
  - Trigger event [operation.6205](https://www.stnewhorizons.org/ai/events/operation.6205.md)
  - **Target "target country":**
    - Trigger event [operation.6206](https://www.stnewhorizons.org/ai/events/operation.6206.md)
    - Set country flag *"target_of_operation_arm_privateers"* (1080 days)
- **Otherwise:**
  - **The source:**
    - **Espionage Operation Event:**
      - Id: Operation.6207

## Triggers (2)

Events this event fires:

- [Privateers Active](https://www.stnewhorizons.org/ai/events/operation.6205.md) (`operation.6205`) - from the event's own effects (not a specific option)
- [Hostiles in \[privateer_system.GetName\]!](https://www.stnewhorizons.org/ai/events/operation.6206.md) (`operation.6206`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md) <- **this event**
- depth 1: [Privateers Active](https://www.stnewhorizons.org/ai/events/operation.6205.md) (`operation.6205`)
- depth 1: [Hostiles in \[privateer_system.GetName\]!](https://www.stnewhorizons.org/ai/events/operation.6206.md) (`operation.6206`)

## Flags set by this event

`target_of_operation_arm_privateers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
