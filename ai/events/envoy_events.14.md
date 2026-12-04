# Special Ops Mission Unsuccessful

- **Type:** Event
- **ID:** `envoy_events.14`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.14](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Special Ops Mission Unsuccessful (text key `envoy_events.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_archaeologists_escaping` ([image](https://www.stnewhorizons.org/pictures/archaeologists_escaping.webp))
- **Source file:** `envoy_events.txt`

## Description

The team we sent to retrieve our rogue envoy, \[event_envoy.GetName\], was unsuccessful in its mission; their vessel was taken into \[From.GetAdj\] custody as they tried to cross the border. The \[From.GetSpeciesNamePlural\] are predictably incensed and are decrying \[Root.GetAdj\] interference in their affairs. For their part, our citizens are dismayed at our handling of the affair and our failure to retrieve the criminal.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- Apply modifier **"Failed Special Ops Mission"** for 3600 days
- **The source:**
  - Apply opinion modifier *"opinion_special_ops_vs_us"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`) - via option 1 "The cheek of it..."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`)
- depth 3: [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`)
- depth 3: [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`)
- depth 4: [Special Ops Mission Successful](https://www.stnewhorizons.org/ai/events/envoy_events.12.md) (`envoy_events.12`)
- depth 4: [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
