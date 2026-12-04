# Gigantic Skeleton

- **Type:** Event
- **ID:** `anomaly.2520`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2520](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2520)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Gigantic Skeleton (text key `anomaly.2520.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

What was previously thought to be assorted mountains in the southern hemisphere of \[From.GetName\] have been identified as the massive skeletal remains of a single colossal alien life form.

The bones have been dated as 3.4 billion years old, but our \[Owner.GetScientistPlural\] have ruled out that \[From.GetName\] could have supported life on that scale at any point in the \[From.GetPlanetMoon\]'s history. \[Owner.GetScientistCapital\] \[Root.GetLeaderName\] has prepared a special research project to delve further into this mystery.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.2](https://www.stnewhorizons.org/ai/events/story.2.md) after 30 days

## Options (2)

1. Fascinating.
2. We might learn a new method of extermination.

## Option 1 of 2: Fascinating.

Button text key: `FASCINATING`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has civic **Determined Exterminator**

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Investigate Gigantic Skeleton
    - Location: This
    - Owner: Root.Owner

## Option 2 of 2: We might learn a new method of extermination.

Button text key: `anomaly.2520.a.term`

### Shows if

The option is only shown if:

- **The owner:**
  - Has civic **Determined Exterminator**

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Investigate Gigantic Skeleton
    - Location: This
    - Owner: Root.Owner

## Triggers (1)

Events this event fires:

- [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`)
- depth 1: [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`)
- depth 2: [Gigantic Skeleton](https://www.stnewhorizons.org/ai/events/anomaly.2520.md) (`anomaly.2520`) <- **this event**
- depth 2: [Atmospheric Ecosystem](https://www.stnewhorizons.org/ai/events/anomaly.300.md) (`anomaly.300`)
- depth 2: [Silicon Life Forms](https://www.stnewhorizons.org/ai/events/anomaly.695.md) (`anomaly.695`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
