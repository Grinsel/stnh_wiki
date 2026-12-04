# I'm a Lanthanite. I've lived for thousands of years

- **Type:** Event
- **ID:** `STH_hero_leader.61`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.61](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** I'm a Lanthanite. I've lived for thousands of years (text key `STH_hero_leader.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Commander Pelia was a female Lanthanite Starfleet officer who lived on Earth from the 6th century BC through at least the 23rd century. She served as an instructor at Starfleet Academy before being assigned to Operational Support Services as chief fleet inspector, and later transferred to the USS Enterprise as chief engineer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.61 - Pelia"*

## Options (3)

1. Recruit Pelia.
2. A new mad scientist sounds perfect.
3. Reject Pelia.

## Option 1 of 3: Recruit Pelia.

Button text key: `STH_hero_leader.61.a`

**Tooltip:** *Selecting this option will unlock a new decision on \[Root.capital_scope.GetName\], which will create the Daystrom Institute deposit.* (key `STH_hero_leader.50.a.tooltip`)

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 20

### Shows if

The option is only shown if:

- Is Evil Earth Empire: **no**

### Effects

- Tiny Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:LanthaniteSpecies
  - Name: Pelia
  - Gender: Female
  - +2500 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Miracle Worker
    - Trait: Commander Pelia
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Change Leader Portrait: CharPelia
    - Set leader flag *"pelia"*
    - Set leader flag *"stnh_hero_leader"*
    - Hero Recruit Message: **yes**

### Flags set

`fixPortrait`, `pelia`, `stnh_hero_leader`

## Option 2 of 3: A new mad scientist sounds perfect.

Button text key: `STH_hero_leader.61.b`

**Tooltip:** *Selecting this option will unlock a new decision on \[Root.capital_scope.GetName\], which will create the Daystrom Institute deposit.* (key `STH_hero_leader.50.a.tooltip`)

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 20

### Shows if

The option is only shown if:

- Is Evil Earth Empire: **yes**

### Effects

- Tiny Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:LanthaniteSpecies
  - Name: Pelia
  - Gender: Female
  - +2500 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Miracle Worker
    - Trait: Taskmaster
    - Trait: Wild Experiments
    - Trait: Commander Pelia
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Change Leader Portrait: CharPelia
    - Set leader flag *"pelia"*
    - Set leader flag *"stnh_hero_leader"*
    - Hero Recruit Message: **yes**

### Flags set

`fixPortrait`, `pelia`, `stnh_hero_leader`

## Option 3 of 3: Reject Pelia.

Button text key: `STH_hero_leader.61.c`

## Triggered By (1)

Events that fire this event:

- [Lanthanites Revealed](https://www.stnewhorizons.org/ai/events/STH_hero_leader.60.md) (`STH_hero_leader.60`) - via option 1 "They are welcome to remain with us."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Lanthanites Revealed](https://www.stnewhorizons.org/ai/events/STH_hero_leader.60.md) (`STH_hero_leader.60`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Lanthanites Revealed](https://www.stnewhorizons.org/ai/events/STH_hero_leader.60.md) (`STH_hero_leader.60`)
- depth 1: [I'm a Lanthanite. I've lived for thousands of years](https://www.stnewhorizons.org/ai/events/STH_hero_leader.61.md) (`STH_hero_leader.61`) <- **this event**

## Flags set by this event

`fixPortrait`, `pelia`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
