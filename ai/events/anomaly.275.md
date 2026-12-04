# Abandoned Thrusting

- **Type:** Event
- **ID:** `anomaly.275`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.275](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.275)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Abandoned Thrusting (text key `anomaly.275.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

In the center of a particularly large crater on \[From.GetName\] lies a cluster of metal shapes, doubtlessly of alien origin.

Science Officer \[Root.GetLeaderName\] is convinced that they are massive, planetoid-mountable propulsion devices, intended to push \[From.GetName\] from its orbit for purposes and destinations unknown. The \[Root.GetName\] is on standby, its crew ready to begin disassembly and analysis of the alleged propulsion systems with the hopes of improving our own thruster technology.

## Options (2)

1. Make it so.
2. Leave the alien devilry be.

## Option 1 of 2: Make it so.

Button text key: `anomaly.275.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **If the following is true:**
    - **Not:** Has researched **Inertia Manipulation**
  - **Then do:**
    - **Give Technology:**
      - Tech: Inertia Manipulation
  - **Otherwise:**
    - **Gain monthly resources (scaled):**
      - Resource: Unity
      - `value = 6`
      - `min = 100`
      - `max = 500`
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Option 2 of 2: Leave the alien devilry be.

Button text key: `anomaly.275.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 6`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1, option 2

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Abandoned Thrusting](https://www.stnewhorizons.org/ai/events/anomaly.275.md) (`anomaly.275`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
