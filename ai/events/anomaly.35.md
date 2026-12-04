# Crashed Scout Craft

- **Type:** Event
- **ID:** `anomaly.35`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.35](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.35)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Crashed Scout Craft (text key `anomaly.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A small scout craft of some kind plowed into the surface of this asteroid millennia ago, creating a shallow canyon. There is no visible cockpit on the ship, leading us to believe it was either piloted by remote or through some kind of primitive artificial intelligence. Although it is too damaged to be salvaged, the ship hasn't been picked clean by looters yet.

## Description variant 2 of 2

A small scout craft of unknown design plowed into the surface of this asteroid millennia ago, creating a shallow canyon. There is no visible cockpit on the ship, leading the Collective to understand it was either piloted by remote or through some kind of primitive artificial intelligence. Although it is too damaged to be recovered in its entirety, the ship may still contain useful information to the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. We will study its design.
2. Its technological distinctiveness will be added to our own.

## Option 1 of 2: We will study its design.

Button text key: `anomaly.35.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Option 2 of 2: Its technological distinctiveness will be added to our own.

Button text key: `anomaly.35.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Crashed Scout Craft](https://www.stnewhorizons.org/ai/events/anomaly.35.md) (`anomaly.35`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
