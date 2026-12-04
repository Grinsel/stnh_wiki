# Signs of Battle

- **Type:** Event
- **ID:** `anomaly.2530`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2530](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2530)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Signs of Battle (text key `anomaly.2530.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

There is clear evidence that a massive space battle took place in close orbit of \[From.GetName\] at some point in the last 5,000 years. The surface on one side of the \[From.GetPlanetMoon\] is pockmarked with craters from stray weapons blasts, and scans from the \[Root.GetName\] have picked up several hulks on the ground.

Though these wrecked ships are all in very poor condition, the fact that anything remains at all after the damage they must have sustained is a testament to their advanced design. Science Officer \[Root.GetLeaderName\] is preparing an expedition to sift through these derelict hulls for any valuable technologies.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `INTRIGUING`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Mount Graveyard Expedition
    - Location: This
    - Owner: Root.Owner

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Signs of Battle](https://www.stnewhorizons.org/ai/events/anomaly.2530.md) (`anomaly.2530`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
