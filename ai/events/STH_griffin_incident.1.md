# The Griffin Incident

- **Type:** Event
- **ID:** `STH_griffin_incident.1`
- **Listed in:** [Events > STH_griffin_incident](https://www.stnewhorizons.org/ai/events/groups/sth-griffin-incident.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.1](https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_griffin_incident` (faction: generic, category: anomaly, 8 events)
- **Title:** The Griffin Incident (text key `STH_griffin_incident.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_GriffinIncident` ([image](https://www.stnewhorizons.org/pictures/GriffinIncident.webp))
- **Source file:** `STH_anomaly_griffin_incident.txt`

## Description

The source of the pulse is a dead vessel drifting in a pocket of distorted subspace. Its registry has been deliberately burned from every surviving plate, but the internal logs still refer to a final emergency order: quarantine the casefile, abandon the ship, and never answer the signal again.

The wreck is quiet now. Too quiet. The closer our teams get, the more their sensor feeds begin to contradict each other.

## Options (3)

1. Recover the casefile under quarantine protocols.
2. Send an away team aboard. We need answers.
3. Mark the wreck and leave it sealed.

## Option 1 of 3: Recover the casefile under quarantine protocols.

Button text key: `STH_griffin_incident.1.a`

### Effects

- **The owner:**
  - Gain Physics Research +300, Society Research +300
- Trigger event [STH_griffin_incident.10](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) after 3 days

### Triggers events

- [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)

## Option 2 of 3: Send an away team aboard. We need answers.

Button text key: `STH_griffin_incident.1.b`

### Effects

- Trigger event [STH_griffin_incident.5](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) after 3 days

### Triggers events

- [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`)

## Option 3 of 3: Mark the wreck and leave it sealed.

Button text key: `STH_griffin_incident.1.c`

### Effects

- **The owner:**
  - Gain Physics Research +150, Society Research +150, Unity +50
- Trigger event [STH_griffin_incident.13](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) after 3 days

### Triggers events

- [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`)

## Triggers (3)

Events this event fires:

- [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`) - from option 2
- [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`) - from option 1
- [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`) - from option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`) <- **this event**
- depth 1: [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- depth 1: [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`)
- depth 1: [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`)
- depth 2: [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)
- depth 3: [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- depth 3: [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
