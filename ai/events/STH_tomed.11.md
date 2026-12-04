# Federation provocation

- **Type:** Event
- **ID:** `STH_tomed.11`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.11](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Federation provocation (text key `STH_tomed.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

The build-up of Starfleet forces along our borders cannot be allowed to continue! They flaunt the sovereignty of our worlds and stir the wrath of the populace, we urge you to take action and allow us to unleash our forces and stage the first-strike attack before they can complete the defense structures around their colony. This maybe the only opportunity we have to strike from the shadows.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Is at war with Target "united federation of planets"
- **Not:** Country flag *"romulan_tomed_incident_attack"* is set
- **Not:** Country flag *"romulan_tomed_incident_end"* is set
- **Not:** Global flag *"tomed_attack_ongoing"* is set
- **Not:** Global flag *"tomed_attack_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"tomed_romulan_leader"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tomed_romulan_leader"* is set
    - Remember this globally as target *"tomed_romulan_leader"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this globally as target *"tomed_romulan_leader"*

## Options (3)

1. Prepare an attack!
2. Prepare an attack!
3. Stand our forces down.

## Option 1 of 3: Prepare an attack!

Button text key: `STH_tomed.11.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Set country flag *"romulan_tomed_incident_attack"*
- **Target "united federation of planets":**
  - Trigger event [STH_tomed.12](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) after 60 days (random delay up to 10 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x100)** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)

### Flags set

`romulan_tomed_incident_attack`

## Option 2 of 3: Prepare an attack!

Button text key: `STH_tomed.11.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"romulan_tomed_incident_attack"*
- **Random Galaxy Planet:**
  - **Where:**
    - Planet flag *"tomed_incident_planet2"* is set
  - Trigger event [STH_tomed.16](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) after 16 days (random delay up to 4 days)

### Triggers events

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)

### Flags set

`romulan_tomed_incident_attack`

## Option 3 of 3: Stand our forces down.

Button text key: `STH_tomed.11.b`

### Effects

- Set country flag *"romulan_tomed_incident_end"*

### Flags set

`romulan_tomed_incident_end`

## Triggered By (3)

Events that fire this event:

- [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`) - via option 4 "Provide our own demonstration of power."
- [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`) - via option 2 "We cannot allow this insult."
- [Military Operation Complete](https://www.stnewhorizons.org/ai/events/STH_tomed.10.md) (`STH_tomed.10`) - via option 1 "We are moving into a dangerous situation."

## Triggers (2)

Events this event fires:

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`) - from option 1
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`) <- **this event**

## Flags set by this event

`romulan_tomed_incident_attack`, `romulan_tomed_incident_end`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
