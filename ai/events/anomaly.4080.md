# Abandoned Sensor Array

- **Type:** Event
- **ID:** `anomaly.4080`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4080](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4080)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Abandoned Sensor Array (text key `anomaly.4080.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

We have found a sensor array, solemnly standing watch on \[From.GetName\]. The \[From.GetPlanetMoon\] has no sapient life to speak of, so it must be an abandoned outpost. It was built recently, but is not functioning.

It would require both repairs and research to bring it back into working condition, while breaking it apart could allow us to learn something new from it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (3)

1. Try to activate it.
2. Scrap it for materials.
3. Leave it alone in case the owner returns.

## Option 1 of 3: Try to activate it.

Button text key: `anomaly.4080.a`

### Effects

- **Enable special project:**
  - Name: Abandoned Sensor Array
  - Owner: Root
  - Location: From

## Option 2 of 3: Scrap it for materials.

Button text key: `SCRAPIT`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Option 3 of 3: Leave it alone in case the owner returns.

Button text key: `anomaly.4080.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Pacifist** ethic OR Has **Pacifist** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Authoritarian** ethic
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 18`
    - `min = 125`
    - `max = 250`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Abandoned Sensor Array](https://www.stnewhorizons.org/ai/events/anomaly.4080.md) (`anomaly.4080`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
