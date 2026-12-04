# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.5001`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5001](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Science Officer \[Root.GetLeaderName\] has managed to isolate the weak signal that was coming from somewhere deep inside the atmosphere of \[From.From.From.GetName\]. It does indeed appear to be a transmission, and we have filtered it through our translation software.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"primitive_planet"*
- **The owner:**
  - Trigger event [story.6](https://www.stnewhorizons.org/ai/events/story.6.md) after 30 days

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `ONSCREEN`

### Effects

- **The owner:**
  - Trigger event [anomaly.5003](https://www.stnewhorizons.org/ai/events/anomaly.5003.md)
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Tollok Rong
    - Rename to **"NAME Tollok Rong"**

### Triggers events

- [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`)

## Triggers (2)

Events this event fires:

- [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`) - from option 1
- [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`) <- **this event**
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`)
- depth 1: [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`)
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
