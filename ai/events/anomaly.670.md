# Nuclear Devastation

- **Type:** Event
- **ID:** `anomaly.670`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.670](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.670)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Nuclear Devastation (text key `anomaly.670.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_city_ruins` ([image](https://www.stnewhorizons.org/pictures/city_ruins.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

Our survey of \[From.GetName\] has revealed that it used to be a pristine continental \[From.GetPlanetMoon\] with a mild climate as little as a thousand years ago. In stark contrast, the atmosphere today is extremely toxic, the surface highly irradiated and the world has long since lost the ability to support life.

We have detected signs that the \[From.GetPlanetMoon\] was the scene of an incredibly destructive thermonuclear war waged between factions of a relatively advanced indigenous pre-space civilization.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. What a waste.

## Option 1 of 1: What a waste.

Button text key: `anomaly.670.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Nuclear Devastation"** for -1 days
- **FROM:**
  - Add deposit: **Ancient Ruins**
  - Add deposit: **Ancient Wreckage**

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Nuclear Devastation](https://www.stnewhorizons.org/ai/events/anomaly.670.md) (`anomaly.670`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
