# The Casefile Secured

- **Type:** Event
- **ID:** `STH_griffin_incident.10`
- **Listed in:** [Events > STH_griffin_incident](https://www.stnewhorizons.org/ai/events/groups/sth-griffin-incident.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.10](https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_griffin_incident` (faction: generic, category: anomaly, 8 events)
- **Title:** The Casefile Secured (text key `STH_griffin_incident.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_GriffinIncident` ([image](https://www.stnewhorizons.org/pictures/GriffinIncident.webp))
- **Source file:** `STH_anomaly_griffin_incident.txt`

## Description

The boarding team returns with a sealed archive core wrapped in layers of emergency isolation plating. Its contents are incomplete, but the surviving data describes a phenomenon that attacks perception before matter. Whatever happened here, the warnings are as valuable as the evidence.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Not:** Has Relic: Griffin Incident Casefile
  - **Then do:**
    - Add Relic: Griffin Incident Casefile
  - **If the following is true:**
    - Has Grand Archive Dlc: **yes**
    - Can Give Specimen: Griffin Incident Casefile
  - **Then do:**
    - **Give Specimen:**
      - Key: Griffin Incident Casefile
      - Origin: The Casefile Secured
  - Gain Physics Research +750, Society Research +750, Minor Artifacts +5
  - Set country flag *"sth_griffin_incident_casefile_recovered"*

## Options (1)

1. Store it under continuous review.

## Option 1 of 1: Store it under continuous review.

Button text key: `STH_griffin_incident.10.a`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +200 Add Experience

## Triggered By (2)

Events that fire this event:

- [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`) - via option 1 "Recover the casefile under quarantine protocols."
- [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`) - via option 1 "Apply cold logic. Fear is not evidence.", option 2 "Anchor the team to voices, touch and verified readings.", option 3 "Follow the Griffin's nightmare to its source."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`)
- depth 1: [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`) <- **this event**
- depth 1: [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`)
- depth 1: [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`)
- depth 2: [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)
- depth 3: [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- depth 3: [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

## Flags set by this event

`sth_griffin_incident_casefile_recovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
