# Lightshow

- **Type:** Event
- **ID:** `anomaly.235`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.235](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.235)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Lightshow (text key `anomaly.235.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_frozen` ([image](https://www.stnewhorizons.org/pictures/frozen_planet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Science Officer \[Root.GetLeaderName\] reports that the luminous waves coursing through the ice that blankets \[From.GetName\] are of alien origin.

Some ancient battle has deposited scattered wreckage from an alien fighter on the frozen planet, and only the exposed core of its main weapons remains intact. It seems this alien race used lasers similar to the ones currently in use by \[Root.Owner.GetSpeciesAdj\] fleets, and the fizzling innards periodically discharge low-powered beams into the ice of \[From.GetName\]. The planet's harsh climate prevents the lasers from actually melting the ice, allowing the chilly matrix to act as a brilliant prism.

**Condition** (this text is used if):

- **The owner:**
  - Has Second Tier Starting Weapon: **yes**

## Description variant 2 of 2

Science Officer \[Root.GetLeaderName\] reports that the luminous waves coursing through the ice that blankets \[From.GetName\] are of alien origin.

Some ancient battle has deposited scattered wreckage from an alien fighter on the frozen planet, and only the exposed core of its main weapons remains intact. It seems this alien race used lasers somewhat more advanced than the ones currently in use by \[Root.Owner.GetSpeciesAdj\] fleets, and the fizzling innards periodically discharge low-powered lasers into the ice of \[From.GetName\]. The planet's harsh climate prevents the lasers from actually melting the ice, allowing the chilly matrix to act as a brilliant prism.

**Condition** (this text is used if):

- **The owner:**
  - Has Second Tier Starting Weapon: **no**

## Options (2)

1. Interesting.
2. We could use that technology.

## Option 1 of 2: Interesting.

Button text key: `INTERESTING`

### Shows if

The option is only shown if:

- **The owner:**
  - Has Second Tier Starting Weapon: **yes**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The leader:**
  - +100 Add Experience

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Option 2 of 2: We could use that technology.

Button text key: `anomaly.235.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has Second Tier Starting Weapon: **no**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The owner:**
  - **Add Random Research Option:**
    - Category: Particles
    - Area: Physics
    - `tier = 2`
    - +50 Add Progress
    - **Fail Effects:**
      - **The root scope -> The leader:**
        - +100 Add Experience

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
- depth 2: [Lightshow](https://www.stnewhorizons.org/ai/events/anomaly.235.md) (`anomaly.235`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
