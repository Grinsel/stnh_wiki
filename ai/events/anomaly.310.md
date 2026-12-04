# Social Experiment

- **Type:** Event
- **ID:** `anomaly.310`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.310](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.310)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Social Experiment (text key `anomaly.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_gas_giant` ([image](https://www.stnewhorizons.org/pictures/gas_giant.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A small aerostat colony was found floating just above the atmosphere of \[From.GetName\]. It appears to have been self-sufficient, and remains from several different species were found on board.

As best as we can tell, the colony was some kind of social experiment conducted centuries ago that ultimately ended with the colonists massacring each other. We have downloaded all of the data found in the colony's limited databanks.

## Description variant 2 of 2

A small aerostat colony was found floating just above the atmosphere of \[From.GetName\]. Sensor sweeps indicate it to have been self-sufficient, and remains from several different species were found on board.

Further analysis indicates the colony was some kind of social experiment conducted centuries ago that ultimately ended with the colonists massacring each other. We have assimilated all of the data found in the colony's limited databanks and added them to the Collective.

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
- depth 2: [Social Experiment](https://www.stnewhorizons.org/ai/events/anomaly.310.md) (`anomaly.310`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
