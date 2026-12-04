# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.26`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.26](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terran_flag` ([image](https://www.stnewhorizons.org/pictures/terran_flag.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Georgiou attended the Imperial Starfleet Academy from 2220 to 2224. Through flattery and seduction she gained a lot of influential allies among notable Starfleet admirals, including Christopher Pike himself, who credited her as a 'dependent, but effective weapon of destruction'. With such connections it did not take her too long to graduate from the Academy and be assigned to the ISS Archimedes. As a Lieutenant, Georgiou participated in numerous combat engagements against alien fleets, while also steadily climbing the ranks, removing the obstacles with favours and assassinations. With her achievements appearing more and more in Starfleet Command's internal documentation, her accelerated promotion to the highest ranks was just a matter of time. Should Georgiou become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.26 - Terran Georgiou Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Philippa Georgiou
  - Gender: Female
  - +22 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Duplicitous
    - Trait: Devious
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"philippaGeorgiou"*
    - Change Leader Portrait: Philippa Georgiou
    - Terran Hero Recruit Message: **yes**
    - **Change Leader Birthday:**
      - BIRTHDAY: 2202

### Flags set

`fixPortrait`, `philippaGeorgiou`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Philippa Georgiou
  - Gender: Female
  - +22 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Duplicitous
    - Trait: Devious
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"philippaGeorgiou"*
    - Change Leader Portrait: Philippa Georgiou
    - Terran Hero Recruit Message: **yes**
    - **Change Leader Birthday:**
      - BIRTHDAY: 2202

### Flags set

`fixPortrait`, `philippaGeorgiou`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hero_leader.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.14.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_leader.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.14.md)
- depth 1: [`STH_hero_leader.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.26.md) (`STH_hero_leader.26`) <- **this event**
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.27.md) (`STH_hero_leader.27`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.28.md) (`STH_hero_leader.28`)

## Flags set by this event

`fixPortrait`, `philippaGeorgiou`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
