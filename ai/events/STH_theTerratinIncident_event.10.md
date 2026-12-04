# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.10`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident4` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident4.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

Captain \[Root.GetLeaderName\] leads an away team to the surface. Discovering vast fields of a crystalline material, the team wanders for hours until finally they come across a vast canyon network. On entering it they lose all communication with the ship, and after several hours wandering they are unable to determine a route out of the network.

## Options (2)

1. Send a second search party.
2. Leave orbit and prepare to warp.

## Option 1 of 2: Send a second search party.

Button text key: `STH_theTerratinIncident_event.10.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theTerratinIncident_event.11](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.11.md) after 2 days
    - **50:**
      - Trigger event [STH_theTerratinIncident_event.12](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.12.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.11.md) (`STH_theTerratinIncident_event.11`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.12.md) (`STH_theTerratinIncident_event.12`)

## Option 2 of 2: Leave orbit and prepare to warp.

Button text key: `STH_theTerratinIncident_event.10.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theTerratinIncident_event.3](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) after 2 days
    - **40:**
      - Trigger event [STH_theTerratinIncident_event.4](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) after 2 days
    - **10:**
      - Trigger event [STH_theTerratinIncident_event.2](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) (`STH_theTerratinIncident_event.2`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) (`STH_theTerratinIncident_event.3`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) (`STH_theTerratinIncident_event.4`)

## Triggered By (1)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`) - via option 2 "Prepare an away team while we still can."

## Triggers (5)

Events this event fires:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) (`STH_theTerratinIncident_event.2`) - from option 2
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) (`STH_theTerratinIncident_event.3`) - from option 2
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) (`STH_theTerratinIncident_event.4`) - from option 2
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.11.md) (`STH_theTerratinIncident_event.11`) - from option 1
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.12.md) (`STH_theTerratinIncident_event.12`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.10.md) (`STH_theTerratinIncident_event.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
