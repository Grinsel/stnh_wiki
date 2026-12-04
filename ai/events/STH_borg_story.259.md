# Advanced Drone Attacking

- **Type:** Event
- **ID:** `STH_borg_story.259`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.259](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.259)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Advanced Drone Attacking (text key `STH_borg_story.259.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgFutureDrone4` ([image](https://www.stnewhorizons.org/pictures/borgFutureDrone4.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Response from target received: \\"You will try.\\"

Target engaging tactical drones. Combat capability exceeds baseline predictions. Exo-plating: Poly-deutonic alloy. Force-field: Multi-spatial modulation. Adaptation rate consistent with theoretical multi-dimensional analysis algorithms.

Adaptations ineffective. Unable to compensate.

Reassess strategy.

**Condition** (this text is used if):

- **None of these:**
  - Ship flag *"tried_adaptation_1"* is set
  - Ship flag *"tried_adaptation_2"* is set
  - Ship flag *"tried_adaptation_3"* is set
  - Ship flag *"tried_adaptation_4"* is set

## Description variant 2 of 2

Adaptations ineffective. Unable to compensate.

Reassess strategy.

**Condition** (this text is used if):

- Ship flag *"tried_adaptation_1"* is set OR Ship flag *"tried_adaptation_2"* is set OR Ship flag *"tried_adaptation_3"* is set OR Ship flag *"tried_adaptation_4"* is set

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +0.1 Reduce Hp Percent

## Options (5)

1. Transport additional drones to target location. Subdue target.
2. Triaxilate internal forcefields. Contain target.
3. Isolate target cortical interlink frequency. Override behavior.
4. Increase tetryon particle density. Overload target shield capacity.
5. Shift operational focus to new parameter: Terminate target.

## Option 1 of 5: Transport additional drones to target location. Subdue target.

Button text key: `STH_borg_story.259.a`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"tried_adaptation_1"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_borg_story.259](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md)
      - Set ship flag *"tried_adaptation_1"*
    - **10:**
      - Trigger event [STH_borg_story.260](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md)
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.8
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.7
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.6
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.5
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.4
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.3

### Triggers events

- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

### Flags set

`tried_adaptation_1`

## Option 2 of 5: Triaxilate internal forcefields. Contain target.

Button text key: `STH_borg_story.259.b`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"tried_adaptation_2"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_borg_story.259](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md)
      - Set ship flag *"tried_adaptation_2"*
    - **10:**
      - Trigger event [STH_borg_story.260](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md)
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.8
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.7
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.6
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.5
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.4
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.3

### Triggers events

- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

### Flags set

`tried_adaptation_2`

## Option 3 of 5: Isolate target cortical interlink frequency. Override behavior.

Button text key: `STH_borg_story.259.c`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"tried_adaptation_3"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_borg_story.259](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md)
      - Set ship flag *"tried_adaptation_3"*
    - **10:**
      - Trigger event [STH_borg_story.260](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md)
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.8
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.7
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.6
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.5
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.4
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.3

### Triggers events

- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

### Flags set

`tried_adaptation_3`

## Option 4 of 5: Increase tetryon particle density. Overload target shield capacity.

Button text key: `STH_borg_story.259.d`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"tried_adaptation_4"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_borg_story.259](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md)
      - Set ship flag *"tried_adaptation_4"*
    - **10:**
      - Trigger event [STH_borg_story.260](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md)
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.8
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.7
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.6
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.5
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.4
      - **Modifier:**
        - `factor = 1.5`
        - Has Hp Percentage: fewer than 0.3

### Triggers events

- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

### Flags set

`tried_adaptation_4`

## Option 5 of 5: Shift operational focus to new parameter: Terminate target.

Button text key: `STH_borg_story.259.e`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_borg_story.260](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md)
      - **Modifier:**
        - `add = 5`
        - Ship flag *"tried_adaptation_1"* is set
      - **Modifier:**
        - `add = 5`
        - Ship flag *"tried_adaptation_2"* is set
      - **Modifier:**
        - `add = 5`
        - Ship flag *"tried_adaptation_3"* is set
      - **Modifier:**
        - `add = 5`
        - Ship flag *"tried_adaptation_4"* is set
    - **30:**
      - Trigger event [STH_borg_story.257](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md)

### Triggers events

- [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

## Triggered By (2)

Events that fire this event:

- [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`) - via option 1 "Inform target: \\"You will be assimilated. Resistance is futile.\\""
- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`) - via option 1 "Transport additional drones to target location. Subdue target.", option 2 "Triaxilate internal forcefields. Contain target.", option 3 "Isolate target cortical interlink frequency. Override behavior.", option 4 "Increase tetryon particle density. Overload target shield capacity."

## Triggers (3)

Events this event fires:

- [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`) - from option 5
- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`) - from option 1, option 2, option 3, option 4
- [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`)
- depth 1: [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`)
- depth 2: [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- depth 2: [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)
- depth 3: [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`) <- **this event**
- depth 3: [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

## Flags set by this event

`tried_adaptation_1`, `tried_adaptation_2`, `tried_adaptation_3`, `tried_adaptation_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
