# Alien Barracks

- **Type:** Event
- **ID:** `anomaly.3015`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3015](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3015)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Alien Barracks (text key `anomaly.3015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The silhouettes discernible from orbit are indeed buildings, and closer inspection reveal them to be of an obvious martial nature. While abandoned for some time - though very recently on a galactic timescale - Science Officer \[Root.GetLeaderName\] believes that secrets of alien tactics may yet be exhumed from beneath the dust that covers the decaying barracks and looted armories.

A Special Project may be issued to study the remains.

## Options (2)

1. Acknowledged.
2. That this outpost is dead and buried speaks volumes.

## Option 1 of 2: Acknowledged.

Button text key: `anomaly.3015.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has **Fanatic Pacifist** ethic

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Alien Barracks
    - Location: This
    - Owner: Root.Owner
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Option 2 of 2: That this outpost is dead and buried speaks volumes.

Button text key: `anomaly.3015.b.pacifist`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Alien Barracks](https://www.stnewhorizons.org/ai/events/anomaly.3015.md) (`anomaly.3015`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
