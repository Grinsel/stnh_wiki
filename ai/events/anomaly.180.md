# Nimkip

- **Type:** Event
- **ID:** `anomaly.180`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.180](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.180)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Nimkip (text key `anomaly.180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

\[From.From.GetName\] is populated by tiny, colorful lifeforms that straddle the divide between flora and fauna. They lack any serious evolutionary potential, but their group coordination and great strength relative to their size is impressive.

Science Officer \[Root.GetLeaderName\] has taken a shine to them, admitting a particular soft spot for "the red ones."

## Options (5)

1. Delightful.
2. The \[Root.Owner.GetName\] will not suffer these creatures to live.
3. We need to remain a passive observer.
4. Leave the poor critters alone, \[Root.GetLeaderName\].
5. THEY WILL BE DEVOURED.

## Option 1 of 5: Delightful.

Button text key: `anomaly.180.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Xenology**
  - **None of these:**
    - Country flag *"timed_trop_pets"* is set
    - Has policy: *"interference_not_allowed"*

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.1](https://www.stnewhorizons.org/ai/events/story.1.md) after 30 days
- **The source:**
  - **Repeat while:**
    - `count = 2`
    - Add deposit: **Isolated Valley**
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"timed_trop_pets"* (1200 days)

### Triggers events

- [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)

### Flags set

`timed_trop_pets`

## Option 2 of 5: The \[Root.Owner.GetName\] will not suffer these creatures to live.

Button text key: `anomaly.180.b`

**Tooltip:** *A swift extermination campaign carried out by the crew of the \[Root.GetName\] will ensure that this cutesy alien menace can never rise to threaten the \[Root.Owner.GetName\].* (key `anomaly.180.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Any one of:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophobe** ethic
    - Has **Fanatic Militarist** ethic
    - Has **Militarist** ethic
    - Has civic **Determined Exterminator**
    - Has civic **Fanatic Purifiers**
  - **None of these:**
    - Has **Fanatic Xenophile** ethic
    - Has **Xenophile** ethic
    - Has policy: *"interference_not_allowed"*
    - Country flag *"timed_trop_pets"* is set

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"timed_trop_pets"* (1200 days)

### Flags set

`timed_trop_pets`

## Option 3 of 5: We need to remain a passive observer.

Button text key: `anomaly.180.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Has policy: *"interference_not_allowed"*

## Option 4 of 5: Leave the poor critters alone, \[Root.GetLeaderName\].

Button text key: `anomaly.180.d`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has policy: *"interference_not_allowed"*
    - Has civic **Determined Exterminator**
    - Has civic **Devouring Swarm**

## Option 5 of 5: THEY WILL BE DEVOURED.

Button text key: `anomaly.180.e`

**Tooltip:** *The nutrients from these cutesy aliens will feed our \[Root.Owner.GetSpeciesSpawnNamePlural\].* (key `anomaly.180.e.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Has civic **Devouring Swarm**
  - **None of these:**
    - Has policy: *"interference_not_allowed"*
    - Country flag *"timed_trop_pets"* is set

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"timed_trop_pets"* (1200 days)

### Flags set

`timed_trop_pets`

## Triggers (1)

Events this event fires:

- [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`)
- depth 1: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- depth 2: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`)
- depth 2: [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`) <- **this event**
- depth 2: [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`)
- depth 2: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`)
- depth 2: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`)

## Flags set by this event

`timed_trop_pets`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
