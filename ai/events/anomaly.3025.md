# Ancient Automata

- **Type:** Event
- **ID:** `anomaly.3025`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3025](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3025)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ancient Automata (text key `anomaly.3025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

One of the major areas of extreme verdancy on \[From.GetName\] is centered on an overgrown alien structure. Initially thought ruined, closer observations by the \[Root.GetName\] reveal that the building has mostly survived the crushing embrace of the planet's flora.

A Special Project has been issued to find a way into the structure.

## Options (1)

1. Very interesting.

## Option 1 of 1: Very interesting.

Button text key: `anomaly.3025.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Reclaimed by Nature
    - Location: This
    - Owner: Root.Owner
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Ancient Automata](https://www.stnewhorizons.org/ai/events/anomaly.3025.md) (`anomaly.3025`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
