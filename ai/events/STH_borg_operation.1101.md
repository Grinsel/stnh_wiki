# Parameter Designation

- **Type:** Event
- **ID:** `STH_borg_operation.1101`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1101](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Parameter Designation (text key `STH_borg_operation.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTOSEra` ([image](https://www.stnewhorizons.org/pictures/borgTOSEra.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description

Displaying available target types. Resource allocation sufficient for single target acquisition and assimilation. Designate priority objective configuration.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - Is not the capital
      - Pops on planet: at least 100
      - **If the following is true:**
        - **The root scope -> The owner:**
          - Has Active Tradition: Hyper-Compression Pattern Buffers
      - **Then do:**
        - Pops on planet: at most 3000
      - **Otherwise:**
        - Pops on planet: at most 1500
      - **The root scope -> The owner:**
        - **Intel Level:**
          - Level: more than low
          - System: Prev.Solar System
    - Remember this as target *"colony_harvest_target_1"*
    - Set variable *"pops_to_harvest"* = trigger:pop_amount
  - **Pick a random owned planet:**
    - **Where:**
      - **Not:** Is the same as Target "colony harvest target 1"
      - Is a colony
      - Is not the capital
      - Pops on planet: at least 1
      - **If the following is true:**
        - **The root scope -> The owner:**
          - Has Active Tradition: Hyper-Compression Pattern Buffers
      - **Then do:**
        - Pops on planet: at most 30
      - **Otherwise:**
        - Pops on planet: at most 15
      - **The root scope -> The owner:**
        - **Intel Level:**
          - Level: more than low
          - System: Prev.Solar System
    - Remember this as target *"colony_harvest_target_2"*
    - Set variable *"pops_to_harvest"* = trigger:pop_amount
  - **Pick a random owned planet:**
    - **Where:**
      - **None of these:**
        - Is the same as Target "colony harvest target 1"
        - Is the same as Target "colony harvest target 2"
      - Is a colony
      - Is not the capital
      - Pops on planet: at least 1
      - **If the following is true:**
        - **The root scope -> The owner:**
          - Has Active Tradition: Hyper-Compression Pattern Buffers
      - **Then do:**
        - Pops on planet: at most 30
      - **Otherwise:**
        - Pops on planet: at most 15
      - **The root scope -> The owner:**
        - **Intel Level:**
          - Level: more than low
          - System: Prev.Solar System
    - Remember this as target *"colony_harvest_target_3"*
    - Set variable *"pops_to_harvest"* = trigger:pop_amount

## Options (5)

1. Assimilate \[colony_harvest_target_1.GetName\] (\[colony_harvest_target_1.pops_to_harvest\] Pops).
2. Assimilate \[colony_harvest_target_2.GetName\] (\[colony_harvest_target_2.pops_to_harvest\] Pops).
3. Assimilate \[colony_harvest_target_3.GetName\] (\[colony_harvest_target_3.pops_to_harvest\] Pops).
4. Revise list.
5. Abort operation.

## Option 1 of 5: Assimilate \[colony_harvest_target_1.GetName\] (\[colony_harvest_target_1.pops_to_harvest\] Pops).

Button text key: `STH_borg_operation.1101.a`

**Tooltip:** *This may provoke a hostile response!* (key `STH_borg_operation.1101.warning.tooltip`)

### Shows if

The option is only shown if:

- Target "colony harvest target 1" exists

### Effects

- ***Behind the scenes:***
  - Create Assimilation Cube Country: **yes**
  - **Target "colony harvest target 1":**
    - Set Carrier Flag: Colony Harvest Target
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**
  - **The source's source:**
    - Trigger event [STH_borg_operation.1151](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md)

### Triggers events

- [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`)

## Option 2 of 5: Assimilate \[colony_harvest_target_2.GetName\] (\[colony_harvest_target_2.pops_to_harvest\] Pops).

Button text key: `STH_borg_operation.1101.b`

**Tooltip:** *This may provoke a hostile response!* (key `STH_borg_operation.1101.warning.tooltip`)

### Shows if

The option is only shown if:

- Target "colony harvest target 2" exists

### Effects

- ***Behind the scenes:***
  - Create Assimilation Cube Country: **yes**
  - **Target "colony harvest target 2":**
    - Set Carrier Flag: Colony Harvest Target
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**
  - **The source's source:**
    - Trigger event [STH_borg_operation.1151](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md)

### Triggers events

- [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`)

## Option 3 of 5: Assimilate \[colony_harvest_target_3.GetName\] (\[colony_harvest_target_3.pops_to_harvest\] Pops).

Button text key: `STH_borg_operation.1101.c`

**Tooltip:** *This may provoke a hostile response!* (key `STH_borg_operation.1101.warning.tooltip`)

### Shows if

The option is only shown if:

- Target "colony harvest target 3" exists

### Effects

- ***Behind the scenes:***
  - Create Assimilation Cube Country: **yes**
  - **Target "colony harvest target 3":**
    - Set Carrier Flag: Colony Harvest Target
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**
  - **The source's source:**
    - Trigger event [STH_borg_operation.1151](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md)

### Triggers events

- [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`)

## Option 4 of 5: Revise list.

Button text key: `STH_borg_operation.1101.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_operation.1101](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md)

### Triggers events

- [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`)

## Option 5 of 5: Abort operation.

Button text key: `STH_borg_operation.1101.e`

### Effects

- Destroy Espionage Operation: From

## Triggered By (1)

Events that fire this event:

- [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`) - via option 4 "Revise list."

## Triggers (2)

Events this event fires:

- [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`) - from option 4
- [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`) <- **this event**
- depth 1: [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`)
- depth 2: [Colony Rescue](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1154.md) (`STH_borg_operation.1154`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
