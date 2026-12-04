# The Final Rest

- **Type:** Event
- **ID:** `anomaly.4015`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4015](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4015)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Final Rest (text key `anomaly.4015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

By what has to be beyond astronomical odds, the \[Root.GetName\] actually managed to pinpoint the source of the odd signals as it soared past through the asteroid belt. A tiny, alien construct. A simple scan reveals that it is some sort of a ritualistic container, holding the remains of an alien spacefarer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (3)

1. Let the coffin continue its voyage.
2. Open the coffin and study the corpse.
3. Bring it to \[Root.Owner.Capital.GetName\] and display it in a museum.

## Option 1 of 3: Let the coffin continue its voyage.

Button text key: `anomaly.4015.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## Option 2 of 3: Open the coffin and study the corpse.

Button text key: `anomaly.4015.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has **Fanatic Xenophile** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.4018](https://www.stnewhorizons.org/ai/events/anomaly.4018.md)

### Triggers events

- [`anomaly.4018`](https://www.stnewhorizons.org/ai/events/anomaly.4018.md)

## Option 3 of 3: Bring it to \[Root.Owner.Capital.GetName\] and display it in a museum.

Button text key: `anomaly.4015.phile`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Xenophile** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.4018](https://www.stnewhorizons.org/ai/events/anomaly.4018.md)

### Triggers events

- [`anomaly.4018`](https://www.stnewhorizons.org/ai/events/anomaly.4018.md)

## Triggers (2)

Events this event fires:

- [`anomaly.4018`](https://www.stnewhorizons.org/ai/events/anomaly.4018.md) - from option 2, option 3
- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [The Final Rest](https://www.stnewhorizons.org/ai/events/anomaly.4015.md) (`anomaly.4015`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
