# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.5`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident2` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident2.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

Captain \[Root.GetLeaderName\] leads an away team to the surface. Discovering vast fields of a crystalline material, the team wanders for hours until finally they come across what appears to be a miniature city near a large boulder. On inspection what appears to be insect-sized vehicles and people wander through the streets. The science officer surmises that this is the origin of the signal, and may hold the key to the crew's shrinking problem.

Moments later the automated return transporter beams the away team to the ship.

The return transport appears to have reverted the away team to their original sizes - a side effect of the transporter retaining their original patterns. The achievement is short lived however, as they discover the rest of the \[Root.GetFleetName\] crew are missing.

A transmission from the surface is received and the leader of the city below formally requests to exchange the safe return of the \[Root.GetFleetName\]'s crew in return for the evacuation of the city's population from \[From.From.GetName\] to a planet nearby. She states that \[From.From.GetName\]'s recent spate of volcanic activity threatens to destroy their colony.

## Options (3)

1. Open a channel to the city, let's negotiate.
2. Leave orbit and prepare to warp.
3. Destroy the city.

## Option 1 of 3: Open a channel to the city, let's negotiate.

Button text key: `STH_theTerratinIncident_event.5.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_theTerratinIncident_event.6](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.6.md) after 2 days
    - **10:**
      - Trigger event [STH_theTerratinIncident_event.7](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.7.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.6.md) (`STH_theTerratinIncident_event.6`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.7.md) (`STH_theTerratinIncident_event.7`)

## Option 2 of 3: Leave orbit and prepare to warp.

Button text key: `STH_theTerratinIncident_event.5.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **100:**
      - Trigger event [STH_theTerratinIncident_event.8](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.8.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.8.md) (`STH_theTerratinIncident_event.8`)

## Option 3 of 3: Destroy the city.

Button text key: `STH_theTerratinIncident_event.5.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **100:**
      - Trigger event [STH_theTerratinIncident_event.9](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.9.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.9.md) (`STH_theTerratinIncident_event.9`)

## Triggered By (1)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`) - via option 2 "Prepare an away team while we still can."

## Triggers (4)

Events this event fires:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.6.md) (`STH_theTerratinIncident_event.6`) - from option 1
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.7.md) (`STH_theTerratinIncident_event.7`) - from option 1
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.8.md) (`STH_theTerratinIncident_event.8`) - from option 2
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.9.md) (`STH_theTerratinIncident_event.9`) - from option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
