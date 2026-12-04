# Strength from Small Places

- **Type:** Event
- **ID:** `anomaly.4077`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4077](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4077)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Strength from Small Places (text key `anomaly.4075.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_microscopic_life` ([image](https://www.stnewhorizons.org/pictures/microscopic_life.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Our military development researchers have made progress with the samples we sent them from \[From.From.GetName\]! They have reconstructed the biological solar cells and documented how they retain heat energy within themselves without taking damage. This has helped them develop a new defensive technology for our fleets.

## Options (4)

1. Marvelous.
2. Marvelous.
3. Marvelous.
4. Marvelous.

## Option 1 of 4: Marvelous.

Button text key: `MARVELOUS`

### Shows if

The option is only shown if:

- **The root scope:**
  - **Not:** Has researched **Advanced Field Manipulations**

### Effects

- **The root scope:**
  - **If the following is true:**
    - Has Tech Option: Advanced Field Manipulations
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.8 Progress
  - **Otherwise:**
    - Add Research Option: Advanced Field Manipulations
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.4 Progress

## Option 2 of 4: Marvelous.

Button text key: `MARVELOUS`

### Shows if

The option is only shown if:

- **The root scope:**
  - Has researched **Advanced Field Manipulations**
  - **Not:** Has researched **Advanced Field Manipulations**

### Effects

- **The root scope:**
  - **If the following is true:**
    - Has Tech Option: Advanced Field Manipulations
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.6 Progress
  - **Otherwise:**
    - Add Research Option: Advanced Field Manipulations
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.3 Progress

## Option 3 of 4: Marvelous.

Button text key: `MARVELOUS`

### Shows if

The option is only shown if:

- **The root scope:**
  - Has researched **Advanced Field Manipulations**
  - **Not:** Has researched **Advanced Field Manipulations**

### Effects

- **The root scope:**
  - **If the following is true:**
    - Has Tech Option: Advanced Field Manipulations
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.5 Progress
  - **Otherwise:**
    - Add Research Option: Advanced Field Manipulations
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.25 Progress

## Option 4 of 4: Marvelous.

Button text key: `MARVELOUS`

### Shows if

The option is only shown if:

- **The root scope:**
  - Has researched **Advanced Field Manipulations**
  - **Not:** Has researched **Advanced Field Manipulations**

### Effects

- **The root scope:**
  - **If the following is true:**
    - Has Tech Option: Advanced Field Manipulations
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.4 Progress
  - **Otherwise:**
    - Add Research Option: Advanced Field Manipulations
    - **Add Tech Progress:**
      - Tech: Advanced Field Manipulations
      - +0.2 Progress

## Triggered By (1)

Events that fire this event:

- [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`) - via option 2 "Try and find a military use."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`)
- depth 1: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- depth 2: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`)
- depth 2: [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`)
- depth 2: [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`)
- depth 2: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`)
- depth 2: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
