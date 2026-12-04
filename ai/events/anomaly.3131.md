# anomaly.3131

- **Type:** Event
- **ID:** `anomaly.3131`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3131](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3131)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_4.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - Has **Materialist** ethic OR Has **Fanatic Materialist** ethic
  - **Then do:**
    - Set country flag *"opt2"*
  - **Otherwise:**
    - Set country flag *"opt3"*
- Trigger event [anomaly.3127](https://www.stnewhorizons.org/ai/events/anomaly.3127.md)

## Triggers (1)

Events this event fires:

- [Ancient Manufactory](https://www.stnewhorizons.org/ai/events/anomaly.3127.md) (`anomaly.3127`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`anomaly.3131`](https://www.stnewhorizons.org/ai/events/anomaly.3131.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.3131`](https://www.stnewhorizons.org/ai/events/anomaly.3131.md) <- **this event**
- depth 1: [Ancient Manufactory](https://www.stnewhorizons.org/ai/events/anomaly.3127.md) (`anomaly.3127`)

## Flags set by this event

`opt2`, `opt3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
