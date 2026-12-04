# Tal Shiar Report

- **Type:** Event
- **ID:** `STH_tomed.2`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.2](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Tal Shiar Report (text key `STH_tomed.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Greetings Praetor, I am \[tomed_romulan_leader.GetName\] and I bring word from our Tal Shiar field operatives from within the United Federation of Planets

Those Federation veruul appear to be on the cusp of a new technological breakthrough that could threaten our security.

It may be the time that we remind those Federation cowards why they should fear our Imperial Might.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_tomed_incident_no"* is set
- Are Story Events Allowed: **yes**
- **Not:** Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - Set leader flag *"tomed_romulan_leader"*
  - Remember this globally as target *"tomed_romulan_leader"*
- **Random System Within Border:**
  - **Where:**
    - **Any one of:**
      - **Any Neighbor System:**
        - Is owned by Target "united federation of planets"
      - **Any System Planet Colony:**
        - Planet flag *"planet_tomed"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Star flag *"tomed_system"* is set
  - **Random System Planet:**
    - Set planet flag *"tomed_incident_planet"*
    - Remember this as target *"tomed_incident_planet"*

## Options (4)

1. Demonstrate the Power of Romulus.
2. Now is not the time.
3. This is not in our interests.
4. Demonstrate the Power of Romulus.

## Option 1 of 4: Demonstrate the Power of Romulus.

Button text key: `STH_tomed.2.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Demonstrate the Power of Romulus
  - Location: Event Target:Tomed Incident Planet

## Option 2 of 4: Now is not the time.

Button text key: `STH_tomed.2.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Trigger event [STH_tomed.2](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) after 360 days (random delay up to 10 days)

### Triggers events

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)

## Option 3 of 4: This is not in our interests.

Button text key: `STH_tomed.2.c`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"romulan_tomed_incident_no"*

### Flags set

`romulan_tomed_incident_no`

## Option 4 of 4: Demonstrate the Power of Romulus.

Button text key: `STH_tomed.2.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 10`
      - The leader exists
    - **Modifier:**
      - `add = 100`
      - The leader exists
      - **The leader:**
        - Leader flag *"tomed_romulan_leader"* is set
  - Set Location: Event Target:Tomed Incident Planet
- **Target "united federation of planets":**
  - Trigger event [STH_tomed.3](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) after 15 days (random delay up to 7 days)

### Triggers events

- [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)

## Triggered By (3)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)
- [`STH_tomed.1`](https://www.stnewhorizons.org/ai/events/STH_tomed.1.md) - via its own effects (not a specific option)
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`) - via option 2 "Now is not the time."

## Triggers (2)

Events this event fires:

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`) - from option 2
- [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`) <- **this event**

## Flags set by this event

`romulan_tomed_incident_no`, `tomed_incident_planet`, `tomed_romulan_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
