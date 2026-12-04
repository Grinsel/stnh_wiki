# Vessel Intercepted

- **Type:** Event
- **ID:** `STH_borg_story.255`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.255](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.255)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Vessel Intercepted (text key `STH_borg_story.255.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgShields2` ([image](https://www.stnewhorizons.org/pictures/borgShields2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Interception complete. Overtaking target. Locking tractor beam. Scanning.

Anomalous drone presence confirmed. Technological distinctiveness does not exist in present Collective database nodes. Acquisition of this technology will bring us closer to perfection. Designate for priority assimilation. Execute capture protocol.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Disable shields.

## Option 1 of 1: Disable shields.

Button text key: `STH_borg_story.255.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **yes**
  - Trigger event [STH_borg_story.256](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) after 1 days

### Triggers events

- [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`)

## Triggers (1)

Events this event fires:

- [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`) <- **this event**
- depth 1: [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`)
- depth 2: [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- depth 2: [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)
- depth 3: [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- depth 3: [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
