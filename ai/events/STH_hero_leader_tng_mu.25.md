# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.25`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.25](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Description

Rachel Garrett was born in Madison, Indiana on Earth. She has served with distinction on numerous vessels, though the psychological profile shows that her family life could be strained. Should Garrett become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader_tng_mu.25 - Garrett Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Rachael Garrett
  - Gender: Female
  - +25 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Rachel Garrett would go on to become a Starfleet legend, as the Red Lady, never knowing when to surrender and never stepping back from a fight.
  - **Traits:**
    - Trait: Aggressive
    - Trait: Unyielding
    - Trait: Elite Admiral
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"rachaelgarrett"*
    - Set leader flag *"sthero"*
    - Terran Hero Recruit Message: **yes**
    - Change Leader Portrait: Garrett (Terra Prime)
    - Change Background Job: Starfleet Commander

### Flags set

`rachaelgarrett`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Rachael Garrett
  - Gender: Female
  - +25 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Rachel Garrett would go on to become a Starfleet legend, as the Red Lady, never knowing when to surrender and never stepping back from a fight.
  - **Traits:**
    - Trait: Aggressive
    - Trait: Unyielding
    - Trait: Elite Admiral
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"rachaelgarrett"*
    - Set leader flag *"sthero"*
    - Terran Hero Recruit Message: **yes**
    - Change Leader Portrait: Garrett (Terra Prime)
    - Change Background Job: Starfleet Commander

### Flags set

`rachaelgarrett`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader_tng_mu.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader3.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md)
- depth 2: [`STH_occupation_situation.100`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.100.md)
- depth 3: [`STH_hero_leader_tng_mu.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md)
- depth 4: [`STH_hero_leader_tng_mu.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.1.md)
- depth 5: [`STH_hero_leader_tng_mu.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md)
- depth 6: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.25.md) (`STH_hero_leader_tng_mu.25`) <- **this event**

## Flags set by this event

`rachaelgarrett`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
