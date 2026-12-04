# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.101`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.101](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgReclamation` ([image](https://www.stnewhorizons.org/pictures/borgReclamation.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The pacification of the stricken Borg cube and its disconnection from the Borg hive mind has led to a unique opportunity to setup a cross species and inter-agency scientific initiative to study the Artifact at close proximity. A department will be set up to investigate the technology and a second division will study the Borg themselves and do whatever can be done to free as many of them from the grip of the collective.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Global flag *"consideringBRP"* is set
  - Global flag *"foundedBRP"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"consideringBRP"*

## Options (1)

1. Start the Project.

## Option 1 of 1: Start the Project.

Button text key: `STH_agency.101.a`

### Effects

- Apply modifier **"Borg Reclamation Project"** for -1 days
- ***Behind the scenes:***
  - Trigger event [STH_agency.110](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)

### Triggers events

- [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove global flag *"consideringBRP"*

## Triggered By (1)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`) - via option 1 "As it should be."

## Triggers (1)

Events this event fires:

- [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`) <- **this event**

## Flags set by this event

`consideringBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
