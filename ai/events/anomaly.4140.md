# Teachings of Explorers

- **Type:** Event
- **ID:** `anomaly.4140`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4140](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4140)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Teachings of Explorers (text key `anomaly.4140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The \[Root.GetName\]'s crew is reporting that they've found something spectacular on \[From.GetName\]. On the surface lies traces of an explorative expedition of another civilization. Left behind are some well-preserved documents and artifacts.

The proposed action by chief Science Officer \[Root.GetLeaderName\] is to send the text findings to our homeworld for translation. There is also the possibility to sell them off to a private investor.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The owner:**
  - Set country flag *"masters_writings_philosophy_found"*
  - Set country flag *"anomaly_140_triggered"*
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
    - Name: Translating Explorers' Texts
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
- depth 2: [Teachings of Explorers](https://www.stnewhorizons.org/ai/events/anomaly.4140.md) (`anomaly.4140`) <- **this event**

## Flags set by this event

`anomaly_140_triggered`, `masters_writings_philosophy_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
