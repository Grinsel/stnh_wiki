# The Ransomeers: SOS

- **Type:** Event
- **ID:** `anomaly.3091`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3091](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3091)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: SOS (text key `anomaly.3091.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The buoy has been verified as one of \[Root.Owner.GetSpeciesAdj\] make, and the signal it's relaying has been stabilized.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"buoy"*

## Options (2)

1. \[Root.Owner.GetSpeciesAdj\] authorities. Identify yourselves.
2. Shut it down. No one is to speak of this.

## Option 1 of 2: \[Root.Owner.GetSpeciesAdj\] authorities. Identify yourselves.

Button text key: `anomaly.3091.a`

**Tooltip:** *Open comms.* (key `anomaly.3091.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.3092](https://www.stnewhorizons.org/ai/events/anomaly.3092.md)

### Triggers events

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3092.md) (`anomaly.3092`)

## Option 2 of 2: Shut it down. No one is to speak of this.

Button text key: `anomaly.3091.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 50

### Effects

- **The owner:**
  - Small Fixed Influence Cost: **yes**

## Triggers (1)

Events this event fires:

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3092.md) (`anomaly.3092`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`) <- **this event**
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3092.md) (`anomaly.3092`)
- depth 2: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3093.md) (`anomaly.3093`)
- depth 2: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3094.md) (`anomaly.3094`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
