# \[From.GetAdj\] Special Ops Mission Thwarted

- **Type:** Event
- **ID:** `envoy_events.13`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.13](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** \[From.GetAdj\] Special Ops Mission Thwarted (text key `envoy_events.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_diplomatic_visit` ([image](https://www.stnewhorizons.org/pictures/diplomatic_visit.webp))
- **Source file:** `envoy_events.txt`

## Description

It seems the \[From.GetName\] were so displeased by our refusal to extradite their rogue envoy \[event_envoy.GetName\] to them that they took matters into their own hands and launched a retrieval mission. However, this mission was bungled, as we intercepted the \[From.GetAdj\] vessel carrying their special operatives as it attempted to cross the border. Measures have been taken to ensure that future attempts will be similarly unsuccessful.

## Options (1)

1. The cheek of it...

## Option 1 of 1: The cheek of it...

Button text key: `envoy_events.13.A`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [envoy_events.14](https://www.stnewhorizons.org/ai/events/envoy_events.14.md)

### Triggers events

- [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`)

## Triggered By (1)

Events that fire this event:

- [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`) - via option 2 "(Lie) Of course, we understand."

## Triggers (1)

Events this event fires:

- [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`)
- depth 3: [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`)
- depth 3: [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`) <- **this event**
- depth 4: [Special Ops Mission Successful](https://www.stnewhorizons.org/ai/events/envoy_events.12.md) (`envoy_events.12`)
- depth 4: [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
