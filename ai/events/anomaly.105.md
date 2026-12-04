# Old-Timey Tunes

- **Type:** Event
- **ID:** `anomaly.105`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.105](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.105)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Old-Timey Tunes (text key `anomaly.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

A golden disc strikes the forward viewport of the \[Root.GetName\] as it is surveying the weak gravitational field of \[From.GetName\]. The object is recovered, and cursory analysis indicates that the minuscule grooves on the disc's surface might be encoded audio and video data, authored by some alien civilization.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"found_voyager"*
  - Trigger event [story.1](https://www.stnewhorizons.org/ai/events/story.1.md) after 30 days

## Options (3)

1. It might make a good coaster for a very big drink.
2. Decode it.
3. Xeno-audiophiles would pay a lot for this.

## Option 1 of 3: It might make a good coaster for a very big drink.

Button text key: `anomaly.105.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Option 2 of 3: Decode it.

Button text key: `anomaly.105.b`

**Tooltip:** *Adds the Sol system coordinates to the Situation Log.* (key `anomaly.105.b.tooltip`)

### Shows if

The option is only shown if:

- **Any System:**
  - **Any one of:**
    - Star flag *"com_sol"* is set
    - Star flag *"nuked_sol"* is set
    - **All of:**
      - Star flag *"primitive_sol"* is set
      - **Any System Planet:**
        - The owner exists
        - **The owner:**
          - Country flag *"humans_early_space_age"* is set

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
  - **Begin event chain:**
    - Event Chain: Find Sol Chain
    - **Target:** this
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - **Any one of:**
        - Star flag *"com_sol"* is set
        - Star flag *"nuked_sol"* is set
        - **All of:**
          - Star flag *"primitive_sol"* is set
          - **Any System Planet:**
            - The owner exists
            - **The owner:**
              - Country flag *"humans_early_space_age"* is set
    - Remember this as target *"earf"*
    - Set star flag *"sol_target"*
  - **The root scope:**
    - **The owner:**
      - Set country flag *"sol_search"*
      - **Create a point of interest:**
        - Id: Sol.1
        - Name: The Sun
        - Desc: Whatever beings sent the artifact into space seem to have originated here. It would be prudent to investigate.
        - Event Chain: Find Sol Chain
        - Location: Event Target:Earf

### Flags set

`sol_search`, `sol_target`

## Option 3 of 3: Xeno-audiophiles would pay a lot for this.

Button text key: `anomaly.105.c`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggers (1)

Events this event fires:

- [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`)
- depth 1: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- depth 2: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`) <- **this event**
- depth 2: [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`)
- depth 2: [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`)
- depth 2: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`)
- depth 2: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`)

## Flags set by this event

`found_voyager`, `sol_search`, `sol_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
