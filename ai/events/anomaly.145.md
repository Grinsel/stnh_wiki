# What Music They Make

- **Type:** Event
- **ID:** `anomaly.145`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.145](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.145)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** What Music They Make (text key `anomaly.145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The animals of \[From.GetName\] - predator and prey alike - gather together as night falls and... sing.

The howls, clicks, chirps, roars and hisses seem discordant at first, but underneath lies a recognizable melody. The crew of the \[Root.GetName\] suggest it's even rather pleasant to hear.

We believe an external influence must have interfered in order to develop this non-sapient choir. We cannot fathom as to why, however we may be able to figure out how they did it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"HBL_MUSIC_1_FLAG"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **The owner:**
  - **If the following is true:**
    - Has Tech Option: Secrets of Life
  - **Then do:**
    - **Add Tech Progress:**
      - Tech: Secrets of Life
      - +0.8 Progress
  - **Otherwise:**
    - Add Research Option: Secrets of Life
    - **Add Tech Progress:**
      - Tech: Secrets of Life
      - +0.5 Progress
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.3](https://www.stnewhorizons.org/ai/events/story.3.md) after 30 days

### Triggers events

- [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)

## Triggers (1)

Events this event fires:

- [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 4: [What Music They Make](https://www.stnewhorizons.org/ai/events/anomaly.145.md) (`anomaly.145`) <- **this event**

## Flags set by this event

`HBL_MUSIC_1_FLAG`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
