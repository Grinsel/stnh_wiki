# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4045`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4045](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4045)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Echoes from the Deep (text key `anomaly.4045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ocean` ([image](https://www.stnewhorizons.org/pictures/ocean_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

After rigorous research, the crew of \[Root.GetName\] has only been able to detect a faint "echo" emanating deep beneath the surface of \[From.GetName\].

The echo resembles a life signature, however it is so distant it is hard to tell if it is real or just the instruments giving off random variations. Science Officer \[Root.GetLeaderName\]'s crew is complaining about bad rest and long hours and cannot take much more.

## Options (4)

1. Calibrate the scanners and look closer to the core!
2. "The crew cannot be trusted. An expedition is needed!"
3. The crew's health comes first.
4. We cannot rest until we get to the bottom of this!

## Option 1 of 4: Calibrate the scanners and look closer to the core!

Button text key: `anomaly.4045.a`

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Meticulous** OR Has trait **Spark of Genius**

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4046](https://www.stnewhorizons.org/ai/events/anomaly.4046.md)

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)

## Option 2 of 4: "The crew cannot be trusted. An expedition is needed!"

Button text key: `anomaly.4045.b`

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Paranoid**

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4049](https://www.stnewhorizons.org/ai/events/anomaly.4049.md)

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)

## Option 3 of 4: The crew's health comes first.

Button text key: `anomaly.4045.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4051](https://www.stnewhorizons.org/ai/events/anomaly.4051.md)

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)

## Option 4 of 4: We cannot rest until we get to the bottom of this!

Button text key: `anomaly.4045.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4052](https://www.stnewhorizons.org/ai/events/anomaly.4052.md)

### Triggers events

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)

## Triggers (4)

Events this event fires:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`) - from option 1
- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`) - from option 2
- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`) - from option 3
- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`) - from option 4

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`) <- **this event**
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
