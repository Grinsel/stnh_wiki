# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.1`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident4` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident4.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] closer to \[From.GetName\] in order to boost reception of the signal from the surface. After several minutes the communications officer is able to clean the signal to the point that it is recognised as Interstat Code, a protocol that has not been used since the dawn of warp travel. The message is a single repeated word: '\[From.GetName\]'.

The source of the signal does not return the ship's hails directly, however a brilliant white light appears to pass through apparently in response.

Almost immediately the crew begin to notice the ship growing around them, until instrument checks confirm it is they instead who have begun to shrink. The science officer surmises that at the current rate of shrinkage the ship will be inoperable within a day...

## Options (3)

1. Leave orbit and prepare to warp.
2. Prepare an away team while we still can.
3. Bombard the planet from orbit!

## Option 1 of 3: Leave orbit and prepare to warp.

Button text key: `STH_theTerratinIncident_event.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_theTerratinIncident_event.2](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) after 2 days
    - **60:**
      - Trigger event [STH_theTerratinIncident_event.3](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) after 2 days
    - **30:**
      - Trigger event [STH_theTerratinIncident_event.4](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) (`STH_theTerratinIncident_event.2`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) (`STH_theTerratinIncident_event.3`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) (`STH_theTerratinIncident_event.4`)

## Option 2 of 3: Prepare an away team while we still can.

Button text key: `STH_theTerratinIncident_event.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_theTerratinIncident_event.5](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) after 2 days
    - **20:**
      - Trigger event [STH_theTerratinIncident_event.10](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.10.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`)
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.10.md) (`STH_theTerratinIncident_event.10`)

## Option 3 of 3: Bombard the planet from orbit!

Button text key: `STH_theTerratinIncident_event.1.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **100:**
      - Trigger event [STH_theTerratinIncident_event.13](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.13.md) after 2 days

### Triggers events

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.13.md) (`STH_theTerratinIncident_event.13`)

## Triggers (6)

Events this event fires:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) (`STH_theTerratinIncident_event.2`) - from option 1
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) (`STH_theTerratinIncident_event.3`) - from option 1
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) (`STH_theTerratinIncident_event.4`) - from option 1
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`) - from option 2
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.10.md) (`STH_theTerratinIncident_event.10`) - from option 2
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.13.md) (`STH_theTerratinIncident_event.13`) - from option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`) <- **this event**
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.10.md) (`STH_theTerratinIncident_event.10`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.13.md) (`STH_theTerratinIncident_event.13`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.2.md) (`STH_theTerratinIncident_event.2`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.3.md) (`STH_theTerratinIncident_event.3`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) (`STH_theTerratinIncident_event.4`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.11.md) (`STH_theTerratinIncident_event.11`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.12.md) (`STH_theTerratinIncident_event.12`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.6.md) (`STH_theTerratinIncident_event.6`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.7.md) (`STH_theTerratinIncident_event.7`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.8.md) (`STH_theTerratinIncident_event.8`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.9.md) (`STH_theTerratinIncident_event.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
