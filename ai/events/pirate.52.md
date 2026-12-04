# pirate.52

- **Type:** Event
- **ID:** `pirate.52`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.52](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pirate_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any relation where:**
    - Country type is **Fail text**
    - Has communications with The root scope
    - **Not:** Has **Gestalt Consciousness** ethic
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [pirate.53](https://www.stnewhorizons.org/ai/events/pirate.53.md)
    - **50:**
      - Trigger event [pirate.54](https://www.stnewhorizons.org/ai/events/pirate.54.md)
- **Otherwise:**
  - Trigger event [pirate.53](https://www.stnewhorizons.org/ai/events/pirate.53.md)

## Triggered By (1)

Events that fire this event:

- [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Rogue Drone Raiding](https://www.stnewhorizons.org/ai/events/pirate.53.md) (`pirate.53`) - from the event's own effects (not a specific option)
- [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.54.md) (`pirate.54`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md)
- depth 1: [Pirates Sighted!](https://www.stnewhorizons.org/ai/events/pirate.50.md) (`pirate.50`)
- depth 1: [`pirate.52`](https://www.stnewhorizons.org/ai/events/pirate.52.md) <- **this event**
- depth 1: [`pirate.55`](https://www.stnewhorizons.org/ai/events/pirate.55.md)
- depth 2: [Rogue Drone Raiding](https://www.stnewhorizons.org/ai/events/pirate.53.md) (`pirate.53`)
- depth 2: [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.54.md) (`pirate.54`)
- depth 2: [Corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.56.md) (`pirate.56`)
- depth 2: [Organic Pirates](https://www.stnewhorizons.org/ai/events/pirate.57.md) (`pirate.57`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
