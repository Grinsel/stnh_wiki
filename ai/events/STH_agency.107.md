# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.107`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.107](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgReclamation` ([image](https://www.stnewhorizons.org/pictures/borgReclamation.webp))
- **Source file:** `STH_agency_events.txt`

## Description

Our association with the Borg Reclamation Project has come to an end, and our leaders have asked us to withdrawn funding and sever the ties. As a result the benefits of being part of the program will be removed.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ignoreBRP"* is set

## Options (2)

1. Understood.
2. This does not concern us.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

## Option 2 of 2: This does not concern us.

Button text key: `STH_agency.9.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"ignoreBRP"* (15 years)

### Flags set

`ignoreBRP`

## Triggered By (1)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.111.md) (`STH_agency.111`) - via option 1 "We will be leaving the project."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)
- depth 6: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.111.md) (`STH_agency.111`)
- depth 8: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.107.md) (`STH_agency.107`) <- **this event**

## Flags set by this event

`ignoreBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
