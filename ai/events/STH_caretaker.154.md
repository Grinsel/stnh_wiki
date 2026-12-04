# Equinox - Home, the Bad Way

- **Type:** Event
- **ID:** `STH_caretaker.154`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.154](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Equinox - Home, the Bad Way (text key `STH_caretaker.154.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_equinoxAliens` ([image](https://www.stnewhorizons.org/pictures/equinoxAliens.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The crews combined and the Nucleogenic alien bodies attached to the engines, the Captain gives the command. Travelling several hundred times faster than thought possible, the ship arrives back in the Alpha Quadrant, after many years of toil the crew are home. The crews morals may have been left behind, but that is small concern next to the sight of recognisable stars.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_Equinox_nucleogenic_power"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is Inside Border: Root
    - Is a colony
    - Is not the capital
  - Remember this globally as target *"voyager_return_location1"*
- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Kathryn Janeway
  - Gender: Female
  - +40 Set Age
  - +5 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Catch Phrase: It's never easy... but if we turn our backs on our principles we stop being human.
  - Custom Description: Admiral Janeway, born Bloomington, Indiana, Earth was a principle and dedicated Starfleet Captain, who travelled the galaxy to get her crew home safely.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Elite Admiral
    - Trait: Scout
    - Trait: Nucleogenic Speed
  - **Effect:**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"kathrynJaneway"*
    - Change Leader Portrait: Kathryn Janeway
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Science Officer
    - **If the following is true:**
      - Is Tng Era: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2336
    - **If the following is true:**
      - Is Tng Era: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2336
- **The newly created leader:**
  - Remember this globally as target *"intrepidAdmiral1"*
- **Create a new fleet:**
  - Name: USS Voyager
  - **Settings:**
    - Can Upgrade: **yes**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: The root scope
    - Set Fleet Stance: Aggressive
    - **Create a new ship:**
      - Name: USS Voyager NCC-74656
      - Design: Intrepid Long Range Prototype
      - Graphical Culture: In Federation
      - Prefix: **yes**
      - **Effect:**
        - Remember this globally as target *"Voyager"*
        - Set ship flag *"voyager"*
        - Set ship flag *"preset_reg"*
        - Apply modifier **"TNG"**
- **The newly created fleet:**
  - Set fleet flag *"voyager"*
  - **Set Location:**
    - **Target:** event_target:voyager_return_location1
    - +100 Distance
    - Angle:
  - Assign leader: Target "intrepidAdmiral1"
  - Set fleet flag *"voyager"*
- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Rudolph Ransom
  - Gender: Male
  - +40 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Scout
    - Trait: Spark of Insanity
  - **Effect:**
    - Change Leader Portrait: CharRRansom
- **The newly created leader:**
  - Remember this as target *"EquinoxAdmiral"*

## Options (1)

1. Set a course for HQ.

## Option 1 of 1: Set a course for HQ.

Button text key: `STH_caretaker.154.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

## Triggered By (2)

Events that fire this event:

- [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`) - via option 2 "Our priority is returning home."
- [Equinox - Dissent](https://www.stnewhorizons.org/ai/events/STH_caretaker.153.md) (`STH_caretaker.153`) - via option 1 "Security hand me a phaser."

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 15.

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
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)
- depth 13: [Equinox - Under Attack](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) (`STH_caretaker.151`)
- depth 14: [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`)
- depth 15: [Equinox - Home, the Bad Way](https://www.stnewhorizons.org/ai/events/STH_caretaker.154.md) (`STH_caretaker.154`) <- **this event**

## Flags set by this event

`fixPortrait`, `kathrynJaneway`, `preset_reg`, `VOY_Equinox_nucleogenic_power`, `voyager`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
