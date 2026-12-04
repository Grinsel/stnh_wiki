# A new role for a decorated Military Hero

- **Type:** Event
- **ID:** `STH_hero_leader.43`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.43](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** A new role for a decorated Military Hero (text key `STH_hero_leader.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_altamid_1` ([image](https://www.stnewhorizons.org/pictures/altamid1.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

As Earth propels itself into the stars, the role of Starfleet becomes ever more important as it begins the process of rolling Earth's other military organisations into a singular spacefaring entity.

Balthazar Edison, hero of United Earth's multiple early conflicts whilst serving with the MACOs is seeking a new role within Starfleet.

Edison is one of many war veterans seeking a place in an unfamiliar world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.43 - Balthazar Edison Choice"*

## Options (2)

1. Offer Command of the Franklin.
2. Offer a role as a Starfleet Commander.

## Option 1 of 2: Offer Command of the Franklin.

Button text key: `STH_hero_leader.43.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Balthazar Edison
  - Gender: Male
  - +37 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - Background Ethic: Militarist
  - Custom Description: Edison served in MACO, a branch of the United Earth Military, in the 22nd century. He began his military service history as a boot camp officer where, as a soldier, he was trained in survival strategies and tactical analysis.
  - **Traits:**
    - Trait: Hero
    - Trait: Champion of the People
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"sthero"*
    - Set leader flag *"BalthazarEdison"*
    - Change Leader Portrait: CharBalthazar
    - Hero Recruit Message: **yes**

### Flags set

`BalthazarEdison`, `fixPortrait`, `sthero`

## Option 2 of 2: Offer a role as a Starfleet Commander.

Button text key: `STH_hero_leader.43.b`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Balthazar Edison
  - Gender: Male
  - +37 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - Background Ethic: Militarist
  - Custom Description: Edison served in MACO, a branch of the United Earth Military, in the 22nd century. He began his military service history as a boot camp officer where, as a soldier, he was trained in survival strategies and tactical analysis.
  - **Traits:**
    - Trait: Hero
    - Trait: Celebrity
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"BalthazarEdison"*
    - Change Leader Portrait: CharBalthazar
    - Hero Recruit Message: **yes**

### Flags set

`BalthazarEdison`, `fixPortrait`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [A new role for a decorated Military Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.43.md) (`STH_hero_leader.43`) <- **this event**

## Flags set by this event

`BalthazarEdison`, `fixPortrait`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
