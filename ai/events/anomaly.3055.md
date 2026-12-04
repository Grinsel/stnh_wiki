# Wooden Hegemony

- **Type:** Event
- **ID:** `anomaly.3055`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3055](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3055)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Wooden Hegemony (text key `anomaly.3055.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

\[From.GetName\] is a tropical planet with a thriving biosphere. A close analysis of surface flora reveals an unexpected lack of diversity, as one particular family of tall trees dominate the ecosystem.

Though not harmful in and of themselves, their monocultural hegemony appears to have a detrimental effect on the survivability of the planet's small animals, and it would be difficult to efficiently cultivate food crops on the surface should colonization ever be attempted.

Science Officer \[Root.GetLeaderName\], a xeno-biologist of some repute, has put together a plan for re-balancing this alien biosphere.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.3](https://www.stnewhorizons.org/ai/events/story.3.md) after 30 days

## Options (2)

1. Approve the plan.
2. Leave the planet be.

## Option 1 of 2: Approve the plan.

Button text key: `anomaly.3055.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Balance Ecosystem
    - Location: This
    - Owner: Root.Owner
- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Unbalanced Ecosystem"** for -1 days

## Option 2 of 2: Leave the planet be.

Button text key: `anomaly.3055.b`

**Tooltip:** *Adds the Unbalanced Ecosystem modifier to \[From.GetName\]: -20%* (key `anomaly.3055.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Unbalanced Ecosystem"** for -1 days

## Triggers (1)

Events this event fires:

- [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 4: [Wooden Hegemony](https://www.stnewhorizons.org/ai/events/anomaly.3055.md) (`anomaly.3055`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
