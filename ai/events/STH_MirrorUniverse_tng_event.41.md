# Ships follow us through the portal

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.41`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.41](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Ships follow us through the portal (text key `STH_MirrorUniverse_tng_event.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

As our team returns to our universe the portal does not close as expected, instead a task force follows them through.

With shields raised and weapons armed, the lead ship hails us...

'Greetings, I am Commander Eddington, from Starfleet and we have come to get our property back, please hand it over and we can end this peacefully.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Terran Crossover Location
  - Remember this globally as target *"terran_crossover_location"*
- **Create a new country:**
  - Name: Starfleet Prime
  - Type: Pirate
  - Name List: Humanncc
  - Species: Event Target:HumanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Federation3.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - customcolor579
      - null
      - null
  - **Effect:**
    - Set Graphical Culture: In Federation
    - Set country flag *"sth_event_country"*
    - Set country flag *"event_starfleet_prime"*
    - Remember this globally as target *"event_starfleet_prime"*
    - **Copy Techs From:**
      - **Target:** event_target:terran_empire
    - Establish Communications No Message: Event Target:Terran Empire
- **The newly created country:**
  - Remember this globally as target *"event_starfleet_prime"*
  - **Create a new leader:**
    - Class: Commander
    - Name: Micheal Eddington
    - Species: Event Target:HumanSpecies
    - Gender: Male
    - +4 Skill
    - **Effect:**
      - Change Leader Portrait: CharEddington
  - **The newly created leader:**
    - Remember this globally as target *"eddington"*

## Options (1)

1. You will need to take it by force.

## Option 1 of 1: You will need to take it by force.

Button text key: `STH_MirrorUniverse_tng_event.41.a`

### Effects

- Set global flag *"terran_crossover_starfleet_revenge"*
- **Create a new fleet:**
  - Name: Starfleet Taskforce
- **The newly created fleet:**
  - Transfer ownership to: Target "terran empire"
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Heavy Escort
    - Graphical Culture: In Federation
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Advanced Cruiser IIa
    - Graphical Culture: In Federation
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Advanced Cruiser IIa
    - Graphical Culture: In Federation
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Explorer IVa
    - Graphical Culture: In Federation
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Frigate Va
    - Graphical Culture: In Federation
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Frigate Va
    - Graphical Culture: In Federation
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Frigate Va
    - Graphical Culture: In Federation
    - Prefix: **no**
  - Transfer ownership to: Target "event starfleet prime"
  - Assign leader: Target "eddington"
  - Set Location: Event Target:Terran Crossover Location
  - Set fleet flag *"event_starfleet_prime_fleet"*
  - Set Fleet Stance: Aggressive
  - Set Aggro Range Measure From: Self
  - +150 Set Aggro Range

### Flags set

`event_starfleet_prime_fleet`, `terran_crossover_starfleet_revenge`

## Triggered By (1)

Events that fire this event:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`) - via option 1 "Obtain the schematics."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Ships follow us through the portal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.41.md) (`STH_MirrorUniverse_tng_event.41`) <- **this event**

## Flags set by this event

`event_starfleet_prime`, `event_starfleet_prime_fleet`, `sth_event_country`, `terran_crossover_starfleet_revenge`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
