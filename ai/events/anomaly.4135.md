# Teachings of Settlers

- **Type:** Event
- **ID:** `anomaly.4135`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4135](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4135)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Teachings of Settlers (text key `anomaly.4135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

On \[From.GetName\] the crew of the \[Root.GetName\] have found something extraordinary. The planet's dunes have hid several ruins, belonging to an interstellar civilization of settlers. The settlements have long been destroyed by the ravages of time.

Science Officer \[Root.GetLeaderName\] is quick to discover a stored cache of valuables and documents. The collection of texts must have been most revered by the settlers, as they were stored amongst other valuables.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The owner:**
  - Set country flag *"masters_writings_politics_found"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"HomePlanet"*

## Options (2)

1. Send it to our homeworld for research.
2. Sell it to a private collector.

## Option 1 of 2: Send it to our homeworld for research.

Button text key: `RESEARCHIT`

### Effects

- **Target "HomePlanet":**
  - **Enable special project:**
    - Name: Translating Settlers' Texts
    - Owner: Root
    - Location: This

## Option 2 of 2: Sell it to a private collector.

Button text key: `anomaly.4135.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 12`
    - `min = 150`
    - `max = 2000`
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 12`
    - `min = 150`
    - `max = 2000`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Teachings of Settlers](https://www.stnewhorizons.org/ai/events/anomaly.4135.md) (`anomaly.4135`) <- **this event**

## Flags set by this event

`masters_writings_politics_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
