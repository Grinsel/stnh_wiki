# The First Kelpien to enter service

- **Type:** Event
- **ID:** `STH_brightest_star.20`
- **Listed in:** [Events > STH_brightest_star](https://www.stnewhorizons.org/ai/events/groups/sth-brightest-star.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.20](https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_brightest_star` (faction: generic, category: anomaly, 14 events)
- **Title:** The First Kelpien to enter service (text key `STH_brightest_star.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_anomaly_brightestStar.txt`

## Description

We have exciting news! After years of training with our best and brightest, Saru has earned his first command and joins us as a leader. All that is left to decide is what career choice needs to be made.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_brightest_star.20 - Saru Choice"*
- Set country flag *"Kelpien_Leader_Recruited"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:KelpienSpecies
  - Name: Saru
  - Gender: Male
  - +20 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Custom Description: Born on Kaminar under the Watchful Eye, Saru was the first Kelpien to have voluntarily left his homeworld, and the first of his species to enter Starfleet service.
  - **Traits:**
    - Trait: Hero
    - Trait: First Contact Specialist
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"saruLeader"*
    - Set leader flag *"sthero"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Commander

### Flags set

`saruLeader`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:KelpienSpecies
  - Name: Saru
  - Gender: Male
  - +20 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Custom Description: Born on Kaminar under the Watchful Eye, Saru was the first Kelpien to have voluntarily left his homeworld, and the first of his species to enter Starfleet service.
  - **Traits:**
    - Trait: Hero
    - Trait: Fleet Organizer
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"saruLeader"*
    - Set leader flag *"sthero"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Commander

### Flags set

`saruLeader`, `sthero`

## Triggered By (2)

Events that fire this event:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.11.md) (`STH_brightest_star.11`) - via option 1 "Sponsor the Kelpien's admission."
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`) - via option 1 "Revenge is sweet."

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.5.md) (`STH_brightest_star.5`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.6.md) (`STH_brightest_star.6`)
- depth 4: [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`) <- **this event**
- depth 4: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.11.md) (`STH_brightest_star.11`)

## Flags set by this event

`Kelpien_Leader_Recruited`, `saruLeader`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
