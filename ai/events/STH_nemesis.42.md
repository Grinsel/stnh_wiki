# Nemesis - Rescue Failed

- **Type:** Event
- **ID:** `STH_nemesis.42`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.42](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Nemesis - Rescue Failed (text key `STH_nemesis.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_deadOfficer` ([image](https://www.stnewhorizons.org/pictures/deadOfficer.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Unfortunately for the the crew of \[nemesis_ship.GetName\] the rescue of \[nemesis_leader.GetName\] was a failure and the Remans were able to fend off the attempt killing \[nemesis_leader.GetName\] in the process. With their leader dead First Officer \[nemesis_leader_1.GetName\] is forced to step into the command chair and attempt to escape to rendezvous with the fleet at \[nemesis_battle.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nemesis_ship"* is set
  - Remember this as target *"nemesis_ship"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nemesis_leader"* is set
  - Remember this as target *"nemesis_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Nemesis Battle
  - Remember this as target *"nemesis_battle"*
  - **The star system:**
    - Remember this as target *"nemesis_battle_system"*
    - Set star flag *"nemesis_battle_system"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name:
  - +30 Set Age
  - +1 Skill
  - **Traits:**
    - Trait: Leading a diplomatic mission
- **The newly created leader:**
  - Remember this as target *"nemesis_leader_1"*
  - Set leader flag *"nemesis_leader_1"*
  - Set leader flag *"nemesis_leader"*

## Options (1)

1. Set course for \[nemesis_battle.GetName\].

## Option 1 of 1: Set course for \[nemesis_battle.GetName\].

Button text key: `STH_nemesis.42.a`

### Effects

- **Enable special project:**
  - Name: Escape from darkness
  - Location: Event Target:Nemesis Battle
- Set country flag *"nemesis_captain_dead"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nemesis_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nemesis_ship"* is set
  - **The fleet:**
    - Assign leader: Target "nemesis leader 1"
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nemesis_leader_1"* is set
  - Remember this globally as target *"nemesis_leader"*

### Flags set

`nemesis_captain_dead`

## Triggered By (1)

Events that fire this event:

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`) - via option 1 "Attempt the rescue."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`)
- depth 1: [Out of the Shadows](https://www.stnewhorizons.org/ai/events/STH_nemesis.37.md) (`STH_nemesis.37`)
- depth 2: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`)
- depth 3: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`)
- depth 4: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`)
- depth 5: [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`)
- depth 5: [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`) <- **this event**

## Flags set by this event

`nemesis_battle_system`, `nemesis_captain_dead`, `nemesis_leader`, `nemesis_leader_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
