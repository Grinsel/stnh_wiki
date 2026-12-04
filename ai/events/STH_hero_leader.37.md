# Hero of the Delta Quadrant

- **Type:** Event
- **ID:** `STH_hero_leader.37`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.37](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Hero of the Delta Quadrant (text key `STH_hero_leader.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Having served as Voyager's Physician during its long journey home, the EMH has returned to Starfleet as a one of the most advanced and experienced Holograms in the fleet and after convincing many of his doubters wrong and thus earning recognition as a lifeform in his own right, the Doctor is ready to serve.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.37 - The Doctor"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - Remember this as target *"earth_target"*
- **Create a new species:**
  - Class: Hologram
  - Portrait: Human
  - Homeworld: Event Target:Earth Target
  - **Traits:**
    - Trait: Holographic Lifeform
- **Last Created Species:**
  - Remember this globally as target *"hologramSpecies"*

## Options (1)

1. I'm a doctor, not a doorstop.

## Option 1 of 1: I'm a doctor, not a doorstop.

Button text key: `STH_hero_leader.37.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HologramSpecies
  - Name: The Doctor
  - Gender: Male
  - +7 Set Age
  - +4 Skill
  - Custom Catch Phrase: Please state the nature of the medical emergency.
  - Custom Description: The Doctor was USS Voyager's Emergency Medical Holographic program (or 'EMH') and chief medical officer during the ship's seven-year journey through the Delta Quadrant earning the right to call himself a sentient being along the way.
  - **Traits:**
    - Trait: Medical Consultant
    - Trait: Meticulous
    - Trait: Spark of Genius
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"emh_doctor"*
    - Set leader flag *"sthero"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Lewis Zimmerman
    - Change Background Job: Medical Intern

### Flags set

`emh_doctor`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 18.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.37.md) (`STH_hero_leader.37`) <- **this event**

## Flags set by this event

`emh_doctor`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
