# Hero of the Delta Quadrant

- **Type:** Event
- **ID:** `STH_hero_leader.40`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.40](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Hero of the Delta Quadrant (text key `STH_hero_leader.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Regarded as some as the best pilot in the fleet, and by others as a no good rogue Tom Paris has had a troubling career thus far. Son of famed Admiral Owen Paris and kicked from Starfleet for covering up a tragic accident, Paris has reformed his ways and served Voyager with distinction. His return to home and glowing references have convinced the Admiralty to give him another chance.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.39 - Paris"*

## Options (1)

1. Are you telling me I'm impossible to resist?

## Option 1 of 1: Are you telling me I'm impossible to resist?

Button text key: `STH_hero_leader.40.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Tom Paris
  - Gender: Male
  - +32 Set Age
  - +2 Skill
  - Background Ethic: Egalitarian
  - Custom Description: The son of a prominent Starfleet admiral, he was dishonorably discharged from Starfleet and later joined the Maquis before being captured and serving time. Was redeemed in the eyes of Starfleet through his actions serving on the USS Voyager.
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Carefree
    - Trait: Squadron Leader
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"tomparis"*
    - Set leader flag *"sthero"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Tom Paris
    - Change Background Job: Starfleet Pilot
    - **If the following is true:**
      - Is Tng Era: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2337
    - **If the following is true:**
      - Is Tng Era: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2337

### Flags set

`sthero`, `tomparis`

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
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.40.md) (`STH_hero_leader.40`) <- **this event**

## Flags set by this event

`sthero`, `tomparis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
