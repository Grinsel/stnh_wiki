# No Logical Exit

- **Type:** Event
- **ID:** `STH_griffin_incident.6`
- **Listed in:** [Events > STH_griffin_incident](https://www.stnewhorizons.org/ai/events/groups/sth-griffin-incident.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.6](https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_griffin_incident` (faction: generic, category: anomaly, 8 events)
- **Title:** No Logical Exit (text key `STH_griffin_incident.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_GriffinIncident` ([image](https://www.stnewhorizons.org/pictures/GriffinIncident.webp))
- **Source file:** `STH_anomaly_griffin_incident.txt`

## Description

The away team forces open a pressure door and steps into a corridor that belongs to the Griffin, then to the \[Root.GetName\], then to neither vessel at all. The bulkheads breathe with old Starfleet distress codes. Faces from the crew manifest appear in the glass, mouthing warnings that arrive a heartbeat before the comms repeat them.

The phenomenon is no longer content to imitate ghosts. It is arranging fear into evidence: lost children, dead officers, impossible blood on clean hands, every private wound dressed up as sensor truth. The officer leading the team feels the ship pressing for one admission: that there may be no rational explanation waiting at the end of this.

## Options (3)

1. Apply cold logic. Fear is not evidence.
2. Anchor the team to voices, touch and verified readings.
3. Follow the Griffin's nightmare to its source.

## Option 1 of 3: Apply cold logic. Fear is not evidence.

Button text key: `STH_griffin_incident.6.a`

### Shows if

The option is only shown if:

- Ship flag *"sth_griffin_incident_logic_path"* is set

### Effects

- Remove ship flag *"sth_griffin_incident_logic_path"*
- **Randomly choose one of:**
  - **75:**
    - Trigger event [STH_griffin_incident.10](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) after 2 days
  - **20:**
    - Trigger event [STH_griffin_incident.12](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) after 2 days
  - **5:**
    - Trigger event [STH_griffin_incident.11](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) after 2 days

### Triggers events

- [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

## Option 2 of 3: Anchor the team to voices, touch and verified readings.

Button text key: `STH_griffin_incident.6.b`

### Shows if

The option is only shown if:

- Ship flag *"sth_griffin_incident_ground_path"* is set

### Effects

- Remove ship flag *"sth_griffin_incident_ground_path"*
- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_griffin_incident.10](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) after 2 days
  - **40:**
    - Trigger event [STH_griffin_incident.12](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) after 2 days
  - **10:**
    - Trigger event [STH_griffin_incident.11](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) after 2 days

### Triggers events

- [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

## Option 3 of 3: Follow the Griffin's nightmare to its source.

Button text key: `STH_griffin_incident.6.c`

### Shows if

The option is only shown if:

- Ship flag *"sth_griffin_incident_pattern_path"* is set

### Effects

- Remove ship flag *"sth_griffin_incident_pattern_path"*
- **Randomly choose one of:**
  - **35:**
    - Trigger event [STH_griffin_incident.10](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) after 2 days
  - **35:**
    - Trigger event [STH_griffin_incident.12](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) after 2 days
  - **30:**
    - Trigger event [STH_griffin_incident.11](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) after 2 days

### Triggers events

- [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

## Triggered By (1)

Events that fire this event:

- [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`) - via option 1 "Accept only what logic can prove.", option 2 "Ground the team in shared physical reality.", option 3 "Follow the impossible pattern to its source."

## Triggers (3)

Events this event fires:

- [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`) - from option 1, option 2, option 3
- [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`) - from option 1, option 2, option 3
- [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`)
- depth 1: [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- depth 1: [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`)
- depth 1: [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`)
- depth 2: [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`) <- **this event**
- depth 3: [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- depth 3: [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
