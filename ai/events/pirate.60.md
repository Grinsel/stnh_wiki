# pirate.60

- **Type:** Event
- **ID:** `pirate.60`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.60](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.60)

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
    - Is a normal country
    - Has communications with The root scope
    - Has Custom Pirates: **no**
- **Then do:**
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [pirate.61](https://www.stnewhorizons.org/ai/events/pirate.61.md)
    - **20:**
      - Trigger event [pirate.62](https://www.stnewhorizons.org/ai/events/pirate.62.md)
- **Otherwise:**
  - Trigger event [pirate.61](https://www.stnewhorizons.org/ai/events/pirate.61.md)

## Triggers (2)

Events this event fires:

- [corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.61.md) (`pirate.61`) - from the event's own effects (not a specific option)
- [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.62.md) (`pirate.62`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`pirate.60`](https://www.stnewhorizons.org/ai/events/pirate.60.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.60`](https://www.stnewhorizons.org/ai/events/pirate.60.md) <- **this event**
- depth 1: [corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.61.md) (`pirate.61`)
- depth 1: [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.62.md) (`pirate.62`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
