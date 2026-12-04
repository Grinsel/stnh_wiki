# Head in the Sand

- **Type:** Event
- **ID:** `anomaly.3060`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3060](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3060)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Head in the Sand (text key `anomaly.3060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Science Officer \[Root.GetLeaderName\] reports that the waves seen rippling across the sandy seas of \[From.GetName\] are, bizarrely enough, the result of active ship thrusters.

An alien vessel lies buried in the sand nose-down, its sputtering propulsion systems weakly agitating the dunes above. It appears to have been down there for some time, slowly driving itself deeper into the desert dunes. The \[Root.GetName\] lacks the means to excavate the struggling ship, and \[Root.GetLeaderName\] recommends sending a military vessel to \[From.GetName\] to unearth it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (3)

1. Acknowledged.
2. We will not take the obvious bait.
3. If there are any organics left they will be terminated.

## Option 1 of 3: Acknowledged.

Button text key: `anomaly.3060.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has civic **Determined Exterminator**

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Head in the Sand
    - Location: This
    - Owner: Root.Owner

## Option 2 of 3: We will not take the obvious bait.

Button text key: `anomaly.3060.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Option 3 of 3: If there are any organics left they will be terminated.

Button text key: `anomaly.3060.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Has civic **Determined Exterminator**

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Head in the Sand
    - Location: This
    - Owner: Root.Owner

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Head in the Sand](https://www.stnewhorizons.org/ai/events/anomaly.3060.md) (`anomaly.3060`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
