# Privateers Active

- **Type:** Event
- **ID:** `operation.6205`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6205](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Privateers Active (text key `operation.6205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:privateer_system`
- **Picture:** `GFX_evt_pirates_attacking_cargo` ([image](https://www.stnewhorizons.org/pictures/pirates_attacking_cargo.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The privateers we armed have established themselves in the \[privateer_system.GetName\] system, and they have immediately begun targeting local shipping. Our analysts expect that the \[target_country.GetName\] will soon have to divert forces to deal with this destabilizing threat within their borders.

**Condition** (this text is used if):

- **Target "target country":**
  - Is not a Hive Mind
  - Is not a Machine Empire

## Description variant 2 of 3

The rogue \[target_country.GetSpeciesNamePlural\] that we supplied with ships and weapons have established themselves in the \[privateer_system.GetName\] system. They are designating everything in the system that does not belong to them as a threat, and our analysts expect that the \[target_country.GetName\] will soon have to divert forces to deal with this destabilizing element.

**Condition** (this text is used if):

- **Target "target country":**
  - Is a Machine Empire

## Description variant 3 of 3

The \[target_country.GetSpeciesName\] mutants that we supplied with ships and weapons have established themselves in the \[privateer_system.GetName\] system. From there they are preying on everything within their reach in their struggle for resources and nutrients. Our analysts expect that the central hive consciousness of the \[target_country.GetName\] will soon have to divert forces to deal with this destabilizing threat within its borders.

**Condition** (this text is used if):

- **Target "target country":**
  - Is a Hive Mind

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any playable country where:**
    - **Count Espionage Operation:**
      - **Where:**
        - Has Espionage Type: Arm Privateers
        - **Target:**
          - Is the same as Target "target country"
      - Count: at least 1
- **Then do:**
  - **Every Playable Country:**
    - **Where:**
      - **Count Espionage Operation:**
        - **Where:**
          - Has Espionage Type: Arm Privateers
          - **Target:**
            - Is the same as Target "target country"
        - Count: at least 1
    - **Random Espionage Operation:**
      - **Where:**
        - Has Espionage Type: Arm Privateers
        - **Target:**
          - Is the same as Target "target country"
      - **Espionage Operation Event:**
        - Id: Operation.6207
        - `days = 2`

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Not:** Country flag *"operation_complete_arm_privateers"* is set
  - **Then do:**
    - **The owner:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"operation_complete_arm_privateers"*
- Destroy Espionage Operation: Fromfrom

## Triggered By (1)

Events that fire this event:

- [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md)
- depth 1: [Privateers Active](https://www.stnewhorizons.org/ai/events/operation.6205.md) (`operation.6205`) <- **this event**
- depth 1: [Hostiles in \[privateer_system.GetName\]!](https://www.stnewhorizons.org/ai/events/operation.6206.md) (`operation.6206`)

## Flags set by this event

`operation_complete_arm_privateers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
