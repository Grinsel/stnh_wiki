# Operation Report. Begin Operation

- **Type:** Event
- **ID:** `STH_operation.1407`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1407](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1407)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operation Report. Begin Operation (text key `STH_operation.1407.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:sabotaged_ship_system`
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our infiltration team have successfully loaded the explosive materials aboard \[target_construction_ship1.GetName\] they await our instructions to begin the plan.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Esp Destroy Ship Construction

## Description variant 2 of 3

Our teams have prepared the computer virus to upload into the core of \[target_science_ship1.GetName\], this will cause a warp core breach and appear as an accident as planned. Ready to begin the operation on your command.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Esp Destroy Ship Science

## Description variant 3 of 3

Our teams have sabotaged a number of key systems onboard \[target_military_ship1.GetName\], this will appear as a systems failure and deal them a critical blow.

**Condition** (this text is used if):

- **The source:**
  - Has Espionage Operation Flag: Esp Destroy Ship Military

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (4)

1. Destroy that ship.
2. Destroy that ship.
3. Destroy that ship.
4. Destroy that ship.

## Option 1 of 4: Destroy that ship.

Button text key: `STH_operation.1407.a`

### Shows if

The option is only shown if:

- Country flag *"esp_destroy_ship_construction"* is set

### Effects

- Remove country flag *"esp_destroy_ship_construction"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `add = 20`
        - Has active modifier **Increase resources level 1**
      - **Modifier:**
        - `add = 20`
        - Has active modifier **Increase resources level 2**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - Trigger event [STH_operation.1408](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md)
    - **10:**
      - **Modifier:**
        - `add = -20`
        - Has active modifier **Increase resources level 1**
      - **Modifier:**
        - `add = -20`
        - Has active modifier **Increase resources level 2**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - Trigger event [STH_operation.1409](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md)

### Triggers events

- [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)

## Option 2 of 4: Destroy that ship.

Button text key: `STH_operation.1407.b`

### Shows if

The option is only shown if:

- Country flag *"esp_destroy_ship_science"* is set

### Effects

- Remove country flag *"esp_destroy_ship_science"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `add = 20`
        - Has active modifier **Increase resources level 1**
      - **Modifier:**
        - `add = 30`
        - Has active modifier **Increase resources level 2**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - **Modifier:**
        - `add = -15`
        - **For any owned ship where:**
          - Ship flag *"esp_target"* is set
          - **The fleet:**
            - **The leader:**
              - Is Hero: **yes**
      - Trigger event [STH_operation.1408](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md)
    - **10:**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - Trigger event [STH_operation.1409](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md)

### Triggers events

- [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)

## Option 3 of 4: Destroy that ship.

Button text key: `STH_operation.1407.c`

### Shows if

The option is only shown if:

- Country flag *"esp_destroy_ship_military"* is set

### Effects

- Remove country flag *"esp_destroy_ship_military"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `add = 20`
        - Has active modifier **Increase resources level 1**
      - **Modifier:**
        - `add = 30`
        - Has active modifier **Increase resources level 2**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - **Modifier:**
        - `add = -15`
        - **For any owned ship where:**
          - Ship flag *"esp_target"* is set
          - **The fleet:**
            - **The leader:**
              - Is Hero: **yes**
      - Trigger event [STH_operation.1409](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md)
    - **10:**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - Trigger event [STH_operation.1408](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md)

### Triggers events

- [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)

## Option 4 of 4: Destroy that ship.

Button text key: `STH_operation.1407.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"esp_destroy_ship_military"* is set
  - Country flag *"esp_destroy_ship_science"* is set
  - Country flag *"esp_destroy_ship_construction"* is set

### Effects

- Remove country flag *"esp_destroy_ship_military"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `add = 20`
        - Has active modifier **Increase resources level 1**
      - **Modifier:**
        - `add = 30`
        - Has active modifier **Increase resources level 2**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - **Modifier:**
        - `add = -15`
        - **For any owned ship where:**
          - Ship flag *"esp_target"* is set
          - **The fleet:**
            - **The leader:**
              - Is Hero: **yes**
      - Trigger event [STH_operation.1409](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md)
    - **10:**
      - **Modifier:**
        - `add = -5`
        - **The source -> Target:**
          - Has Counter Espionage 2: **yes**
      - **Modifier:**
        - `add = -10`
        - **The source -> Target:**
          - Has Counter Espionage 3: **yes**
      - **Modifier:**
        - `add = -15`
        - **The source -> Target:**
          - Has Counter Espionage Special: **yes**
      - Trigger event [STH_operation.1408](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md)

### Triggers events

- [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)

## Triggers (2)

Events this event fires:

- [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`) - from option 1, option 2, option 3, option 4
- [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`) <- **this event**
- depth 1: [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- depth 1: [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)
- depth 2: [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`)
- depth 2: [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
