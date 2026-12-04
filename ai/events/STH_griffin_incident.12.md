# A Partial Recovery

- **Type:** Event
- **ID:** `STH_griffin_incident.12`
- **Listed in:** [Events > STH_griffin_incident](https://www.stnewhorizons.org/ai/events/groups/sth-griffin-incident.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.12](https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_griffin_incident` (faction: generic, category: anomaly, 8 events)
- **Title:** A Partial Recovery (text key `STH_griffin_incident.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_GriffinIncident` ([image](https://www.stnewhorizons.org/pictures/GriffinIncident.webp))
- **Source file:** `STH_anomaly_griffin_incident.txt`

## Description

The team aborts the boarding action after the wreck begins replaying memories from their own mission logs. They recover enough telemetry to reconstruct part of the incident, but the archive core itself collapses into inert debris before it can be secured.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Gain Physics Research +500, Society Research +500, Unity +100
  - Set country flag *"sth_griffin_incident_partial_recovery"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +100 Add Experience

## Options (1)

1. Some mysteries are warnings.

## Option 1 of 1: Some mysteries are warnings.

Button text key: `STH_griffin_incident.12.a`

## Triggered By (1)

Events that fire this event:

- [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`) - via option 1 "Apply cold logic. Fear is not evidence.", option 2 "Anchor the team to voices, touch and verified readings.", option 3 "Follow the Griffin's nightmare to its source."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`)
- depth 1: [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- depth 1: [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`)
- depth 1: [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`)
- depth 2: [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)
- depth 3: [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- depth 3: [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`) <- **this event**

## Flags set by this event

`sth_griffin_incident_partial_recovery`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
