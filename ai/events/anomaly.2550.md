# Automated Shipyard

- **Type:** Event
- **ID:** `anomaly.2550`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2550](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2550)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Automated Shipyard (text key `anomaly.2550.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

While conducting their survey of \[From.GetName\], the \[Root.GetName\] detected the remains of an automated shipyard in orbit. It is at least a thousand years old and seems to have been subjected to a heavy missile barrage, but one of its manufacturing bays is still in working condition.

Science Officer \[Root.GetLeaderName\] is confident that power can be restored to the shipyard, but it would be a significant project.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Repair Automated Shipyard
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
- depth 2: [Automated Shipyard](https://www.stnewhorizons.org/ai/events/anomaly.2550.md) (`anomaly.2550`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
