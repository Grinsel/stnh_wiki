# Silicon Life Forms

- **Type:** Event
- **ID:** `anomaly.695`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.695](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.695)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Silicon Life Forms (text key `anomaly.695.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_underground_civilization` ([image](https://www.stnewhorizons.org/pictures/underground_civilization.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

Some kind of burrowing silicon-based life form inhabits a vast network of tunnels beneath the barren surface of \[From.GetName\]. As best as we can tell, the creatures feed off rocks and there is evidence to suggest that they possess a rudimentary form of intelligence. Their tunneling efforts have shuffled large amounts of valuable minerals to the surface.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.2](https://www.stnewhorizons.org/ai/events/story.2.md) after 30 days

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `INTRIGUING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Silicon Life Forms"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Mine

## Triggers (1)

Events this event fires:

- [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`)
- depth 1: [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`)
- depth 2: [Gigantic Skeleton](https://www.stnewhorizons.org/ai/events/anomaly.2520.md) (`anomaly.2520`)
- depth 2: [Atmospheric Ecosystem](https://www.stnewhorizons.org/ai/events/anomaly.300.md) (`anomaly.300`)
- depth 2: [Silicon Life Forms](https://www.stnewhorizons.org/ai/events/anomaly.695.md) (`anomaly.695`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
