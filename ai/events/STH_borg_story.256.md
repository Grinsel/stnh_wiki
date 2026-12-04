# Vessel Resisting

- **Type:** Event
- **ID:** `STH_borg_story.256`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.256](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.256)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Vessel Resisting (text key `STH_borg_story.256.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voyagerAttack` ([image](https://www.stnewhorizons.org/pictures/voyagerAttack.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Detecting unknown shield modulation from target vessel. Tractor beam failure. Target engaging evasive maneuvers. Counteract.

Our vessel is under fire. Target weapons output exceeding expected parameters. Significant damage detected. We must adapt.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +0.1 Reduce Hp Percent

## Options (2)

1. Adapt to target shield modulation. Reacquire tractor lock.
2. Adapt to target weapons. Neutralize threat.

## Option 1 of 2: Adapt to target shield modulation. Reacquire tractor lock.

Button text key: `STH_borg_story.256.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_borg_story.257](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) after 1 days
    - **25:**
      - +0.2 Reduce Hp Percent
      - Trigger event [STH_borg_story.258](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) after 1 days

### Triggers events

- [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)

## Option 2 of 2: Adapt to target weapons. Neutralize threat.

Button text key: `STH_borg_story.256.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_story.258](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) after 1 days

### Triggers events

- [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)

## Triggered By (1)

Events that fire this event:

- [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`) - via option 1 "Disable shields."

## Triggers (2)

Events this event fires:

- [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`) - from option 1
- [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`) - from option 1, option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`)
- depth 1: [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`) <- **this event**
- depth 2: [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- depth 2: [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)
- depth 3: [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- depth 3: [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
