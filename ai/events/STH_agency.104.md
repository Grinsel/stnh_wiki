# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.104`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.104](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgReclamation` ([image](https://www.stnewhorizons.org/pictures/borgReclamation.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The Galaxy wide project, named the Borg Reclamation Project have formally approached us to ask if we would like to join the project and work with scientists from across the galaxy at the Artifact.

Together the best minds across multiple species should be able to make massive breakthroughs and deepen our knowledge of this unique race.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Has Normal Events: **yes**
- **None of these:**
  - Country flag *"BRP_member"* is set
  - Country flag *"consideringBRP"* is set
  - Country flag *"invitedBRP"* is set
  - Country flag *"recentBRPCreateRequest"* is set
- **For any owned leader where:**
  - Has Total Skill: at least 3
  - Leader Class: Scientist
- Target "borg reclamation project" exists
- Has Energy Credits: Amount: more than 150
- **For any country where:**
  - Country flag *"IME_member"* is set
  - Has communications with The root scope
  - **Not:** Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Set country flag *"recentBRPCreateRequest"* (720 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"BRP_member"* is set
    - Has communications with The root scope
  - Remember this as target *"BRP_notifier"*
- Set country flag *"consideringBRP"*
- Set country flag *"invitedBRP"*
- Establish Communications No Message: Event Target:Borg Reclamation Project

## Options (2)

1. Join the project.
2. Now is not the time.

## Option 1 of 2: Join the project.

Button text key: `STH_agency.104.a`

### Effects

- Gain Energy Credits -150
- Apply modifier **"Borg Reclamation Project"** for -1 days
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"BRP_member"* is set
    - Trigger event [STH_agency.105](https://www.stnewhorizons.org/ai/events/STH_agency.105.md)
  - Set country flag *"BRP_member"*
  - Establish Communications No Message: Event Target:Borg Reclamation Project
  - Trigger event [STH_agency.112](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) after 7 days (random delay up to 3 days)

### Triggers events

- [`STH_agency.105`](https://www.stnewhorizons.org/ai/events/STH_agency.105.md)
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)

### Flags set

`BRP_member`

## Option 2 of 2: Now is not the time.

Button text key: `STH_agency.104.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"consideringBRP"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [`STH_agency.105`](https://www.stnewhorizons.org/ai/events/STH_agency.105.md) - from option 1
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - from option 1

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
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.104.md) (`STH_agency.104`) <- **this event**

## Flags set by this event

`BRP_member`, `consideringBRP`, `invitedBRP`, `recentBRPCreateRequest`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
