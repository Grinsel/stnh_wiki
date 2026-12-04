# Graviton Crystal

- **Type:** Event
- **ID:** `STH_minor_anomaly.211`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.211](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.211)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Graviton Crystal (text key `STH_minor_anomaly.211.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Transferring the promethean quartz crystal to the \[Root.GetFleetName\] was a disastrous mistake. When materialised, the crystal immediately began draining the vessel's power supply while graviton bursts destabilised the warp core.

Within a matter of seconds the core breached, killing all aboard the \[Root.GetFleetName\].

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_minor_anomaly.211.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Very Small Scaling Research Reward:**
      - Research Type: Physics Research
  - **The fleet:**
    - Destroy Fleet: This
  - **FROM:**
    - Remove planet flag *"spaceborn_alien_egg_museum"*
    - Remove planet flag *"spaceborn_alien_egg_research"*
    - Remove planet flag *"spaceborn_alien_egg_bought"*
  - Clear Global Event Target: Spaceborn Alien Nest
  - Clear Global Event Target: Spaceborn Alien Nest System
  - Clear Global Event Target: Alien Eggs Ship
  - Clear Global Event Target: Alien Eggs Scientist
  - Clear Global Event Target: Alien Eggs Planet

## Triggered By (1)

Events that fire this event:

- [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`) - via option 1 "Return the crystal to its origin."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`)
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.211.md) (`STH_minor_anomaly.211`) <- **this event**
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.212.md) (`STH_minor_anomaly.212`)
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.213.md) (`STH_minor_anomaly.213`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
