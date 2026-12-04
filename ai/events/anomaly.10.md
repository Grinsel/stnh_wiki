# Asteroid Fauna

- **Type:** Event
- **ID:** `anomaly.10`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.10](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Asteroid Fauna (text key `anomaly.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Amazingly, while conducting their survey of \[From.GetName\], the crew of the \[Root.GetName\] picked up several life signs coming from within the asteroid. There appears to be a colony of large burrowing worm-like lithovores within the rock, which has been riddled with tunnels. These unique life forms have somehow adapted to a life in the coldness of space.

## Description variant 2 of 2

Whilst conducting a survey of \[From.GetName\], the drones of the \[Root.GetName\] picked up several life signs coming from within the asteroid. There appears to be a colony of large, burrowing worm-like lithovores within the rock, which has been riddled with tunnels. These unique imperfect life forms have somehow adapted to a life in the coldness of space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.2](https://www.stnewhorizons.org/ai/events/story.2.md) after 30 days

## Options (2)

1. These creatures should be studied.
2. Their biological distinctiveness will be added to our own.

## Option 1 of 2: These creatures should be studied.

Button text key: `anomaly.10.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Asteroid Life Forms"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Ruins

## Option 2 of 2: Their biological distinctiveness will be added to our own.

Button text key: `anomaly.10.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Asteroid Life Forms"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Ruins

## Triggers (1)

Events this event fires:

- [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`) <- **this event**
- depth 1: [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`)
- depth 2: [Gigantic Skeleton](https://www.stnewhorizons.org/ai/events/anomaly.2520.md) (`anomaly.2520`)
- depth 2: [Atmospheric Ecosystem](https://www.stnewhorizons.org/ai/events/anomaly.300.md) (`anomaly.300`)
- depth 2: [Silicon Life Forms](https://www.stnewhorizons.org/ai/events/anomaly.695.md) (`anomaly.695`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
