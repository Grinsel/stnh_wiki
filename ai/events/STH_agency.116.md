# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.116`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.116](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description

We can provide an update on the latest research and findings from our teams working with the drones and E-Bs. Once we have transferred the data over to your scientists it will take some time before we have accumulated more research to send on.

## Trigger Conditions

The event can only fire if:

- Target "borg reclamation project" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"talkingToBRP"*

## Options (2)

1. Transfer the latest research.
2. Back.

## Option 1 of 2: Transfer the latest research.

Button text key: `STH_agency.116.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"BRP_research_cooldown"* is set

### Effects

- Set country flag *"BRP_research_cooldown"* (2500 days)

### Flags set

`BRP_research_cooldown`

## Option 2 of 2: Back.

Button text key: `sth_back`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"talkingToBRP"*
  - Trigger event [STH_agency.112](https://www.stnewhorizons.org/ai/events/STH_agency.112.md)

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"talkingToBRP"*

## Triggered By (1)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - via option 6 "Request research data."

## Triggers (1)

Events this event fires:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - from option 2

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)
- depth 6: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.116.md) (`STH_agency.116`) <- **this event**

## Flags set by this event

`BRP_research_cooldown`, `talkingToBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
