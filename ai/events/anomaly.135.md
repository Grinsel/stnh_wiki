# Abandoned Amusement Park

- **Type:** Event
- **ID:** `anomaly.135`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.135](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.135)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Abandoned Amusement Park (text key `anomaly.135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_alien_city` ([image](https://www.stnewhorizons.org/pictures/alien_city.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The structures on \[From.GetName\] are not as old as we first believed. It is a playground or amusement park of some sort. Science Officer \[Root.GetLeaderName\] notes that many of the contraptions are highly complex creations that we can learn much from and that, from the builders' alien point of view, this might have been a cutting-edge sensor array or even a gigantic art installation.

Regardless, to us \[Root.Owner.GetSpeciesNamePlural\], it looks mostly like a place where you would take your young and let them amuse themselves.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - **None of these:**
    - Planet class is **Class D (Asteroid)**
    - Planet class is **Class J (Gas Giant)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `INTRIGUING`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Abandoned Amusement Park](https://www.stnewhorizons.org/ai/events/anomaly.135.md) (`anomaly.135`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
