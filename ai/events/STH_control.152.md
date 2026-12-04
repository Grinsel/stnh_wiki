# STH_control.152

- **Type:** Event
- **ID:** `STH_control.152`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.152](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.152)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_control_ai_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Queue Actions:**
  - **Find Closest System:**
    - **Trigger:**
      - Id: STH Control.152.Trigger.1
      - **Any System Planet:**
        - Is the capital world
    - **Found System:**
      - Move To: THIS

## Triggered By (2)

Events that fire this event:

- [Reports of attacks](https://www.stnewhorizons.org/ai/events/STH_control.100.md) (`STH_control.100`) - via its own effects (not a specific option)
- [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`)
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.150.md) (`STH_control.150`)
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`)
- depth 2: [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`)
- depth 2: [Reports of attacks](https://www.stnewhorizons.org/ai/events/STH_control.100.md) (`STH_control.100`)
- depth 3: [`STH_control.152`](https://www.stnewhorizons.org/ai/events/STH_control.152.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
