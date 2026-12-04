# The Mind Reflected

- **Type:** Event
- **ID:** `STH_griffin_incident.5`
- **Listed in:** [Events > STH_griffin_incident](https://www.stnewhorizons.org/ai/events/groups/sth-griffin-incident.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.5](https://www.stnewhorizons.org/events.html?namespace=STH_griffin_incident&selectedEvent=STH_griffin_incident.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_griffin_incident` (faction: generic, category: anomaly, 8 events)
- **Title:** The Mind Reflected (text key `STH_griffin_incident.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_GriffinIncident` ([image](https://www.stnewhorizons.org/pictures/GriffinIncident.webp))
- **Source file:** `STH_anomaly_griffin_incident.txt`

## Description

Once aboard the wreck, the boarding party begins reporting impossible sensor returns and voices speaking from sealed compartments. The officer leading the team insists the phenomenon is not merely deceiving the instruments; it is arranging memories, instincts and fears into a false chain of cause and effect.

For a moment, every escape route seems both open and impossible. The officer must choose which truth to trust.

## Options (3)

1. Accept only what logic can prove.
2. Ground the team in shared physical reality.
3. Follow the impossible pattern to its source.

## Option 1 of 3: Accept only what logic can prove.

Button text key: `STH_griffin_incident.5.a`

### Shows if

The option is only shown if:

- The leader exists
- **Any one of:**
  - **The leader:**
    - Leader flag *"spock"* is set OR Leader flag *"mirror_spock"* is set OR Has trait **Spock, son of Sarek** OR Has trait **Spark of Genius** OR Has trait **Spark Of Genius 2**
  - **The leader -> The species:**
    - Species class is **Humanoid** OR Species flag *"vulcan_species"* is set OR Has trait **Logical** OR Has trait **Intelligent** OR Has trait **Erudite**

### Effects

- Set ship flag *"sth_griffin_incident_logic_path"*
- Trigger event [STH_griffin_incident.6](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) after 2 days

### Triggers events

- [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)

### Flags set

`sth_griffin_incident_logic_path`

## Option 2 of 3: Ground the team in shared physical reality.

Button text key: `STH_griffin_incident.5.b`

### Effects

- Set ship flag *"sth_griffin_incident_ground_path"*
- Trigger event [STH_griffin_incident.6](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) after 2 days

### Triggers events

- [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)

### Flags set

`sth_griffin_incident_ground_path`

## Option 3 of 3: Follow the impossible pattern to its source.

Button text key: `STH_griffin_incident.5.c`

### Effects

- Set ship flag *"sth_griffin_incident_pattern_path"*
- Trigger event [STH_griffin_incident.6](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) after 2 days

### Triggers events

- [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)

### Flags set

`sth_griffin_incident_pattern_path`

## Triggered By (1)

Events that fire this event:

- [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`) - via option 2 "Send an away team aboard. We need answers."

## Triggers (1)

Events this event fires:

- [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Griffin Incident](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.1.md) (`STH_griffin_incident.1`)
- depth 1: [The Casefile Secured](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.10.md) (`STH_griffin_incident.10`)
- depth 1: [Quarantine Marker Deployed](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.13.md) (`STH_griffin_incident.13`)
- depth 1: [The Mind Reflected](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.5.md) (`STH_griffin_incident.5`) <- **this event**
- depth 2: [No Logical Exit](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.6.md) (`STH_griffin_incident.6`)
- depth 3: [An Officer Lost](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.11.md) (`STH_griffin_incident.11`)
- depth 3: [A Partial Recovery](https://www.stnewhorizons.org/ai/events/STH_griffin_incident.12.md) (`STH_griffin_incident.12`)

## Flags set by this event

`sth_griffin_incident_ground_path`, `sth_griffin_incident_logic_path`, `sth_griffin_incident_pattern_path`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
