# arkship.1

- **Type:** Event
- **ID:** `arkship.1`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.1](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_arkship_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Nomadic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - **Modifier:**
      - `factor = 0`
      - Years passed: fewer than 5
    - **Modifier:**
      - `factor = 1.5`
      - Mid Game Years Passed: fewer than 1
      - Years passed: at least 5
    - **Modifier:**
      - `factor = 0`
      - Country flag *"nomad_recent_war"* is set
    - **Modifier:**
      - `factor = 0`
      - **None of the following:**
        - **For any owned ship where:**
          - Is Arkship Ship: **yes**
          - Is In Combat: **no**
    - Generate Arkship Event: **yes**
  - **100:**
    - Trigger event [arkship.1](https://www.stnewhorizons.org/ai/events/arkship.1.md) after 1080 days (random delay up to 720 days)
- Trigger event [nomads.7000](https://www.stnewhorizons.org/ai/events/nomads.7000.md)

## Triggered By (2)

Events that fire this event:

- [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md) - via its own effects (not a specific option)
- [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md) - from the event's own effects (not a specific option)
- [`nomads.7000`](https://www.stnewhorizons.org/ai/events/nomads.7000.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`)
- depth 1: [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md) <- **this event**
- depth 2: [`nomads.7000`](https://www.stnewhorizons.org/ai/events/nomads.7000.md)
- depth 3: [Drifters and Settlers](https://www.stnewhorizons.org/ai/events/STH_nomads.7005.md) (`STH_nomads.7005`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
