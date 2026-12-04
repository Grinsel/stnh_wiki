# Incoming Transmission

- **Type:** Event
- **ID:** `envoy_events.8`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.8](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `envoy_events.txt`

## Description

Esteemed \[Root.GetSpeciesNamePlural\]! It has come to our attention that a \[From.GetAdj\] criminal has taken refuge in your nation. The miscreant, our former envoy \[event_envoy.GetName\], broke all bonds of loyalty - along with the most fundamental laws of our nation - to elope with a \[other_species_nation.GetAdj\].

We would kindly ask that the criminal be returned to us, so that \[event_envoy.GetSheHe\] can face trial for \[event_envoy.GetHerHis\] crimes.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (2)

1. Of course.
2. No way! \[event_envoy.GetSheHeCap\] \[event_envoy.GetIsAre\] under our protection.

## Option 1 of 2: Of course.

Button text key: `envoy_events.8.A`

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_extradited_envoy"* towards The root scope
  - ***Behind the scenes:***
    - Trigger event [envoy_events.9](https://www.stnewhorizons.org/ai/events/envoy_events.9.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Less likely (x0.33)** if
  - **Opinion Level:**
    - Who: From
    - Level: at most poor
- **Less likely (x0.33)** if
  - **Opinion Level:**
    - Who: From
    - Level: at most terrible
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: From
    - Level: at least good
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: From
    - Level: at least excellent

### Triggers events

- [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`)

## Option 2 of 2: No way! \[event_envoy.GetSheHeCap\] \[event_envoy.GetIsAre\] under our protection.

Button text key: `envoy_events.8.B`

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_refused_extradited_envoy"* towards The root scope
  - ***Behind the scenes:***
    - Trigger event [envoy_events.10](https://www.stnewhorizons.org/ai/events/envoy_events.10.md)
- Gain 20 intel on The source

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`)

## Triggered By (1)

Events that fire this event:

- [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`) - via option 2 "Approach them and appeal to reason."

## Triggers (2)

Events this event fires:

- [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`) - from option 1
- [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`) <- **this event**
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`)
- depth 3: [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`)
- depth 3: [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`)
- depth 4: [Special Ops Mission Successful](https://www.stnewhorizons.org/ai/events/envoy_events.12.md) (`envoy_events.12`)
- depth 4: [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
