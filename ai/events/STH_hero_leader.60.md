# Lanthanites Revealed

- **Type:** Event
- **ID:** `STH_hero_leader.60`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.60](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Lanthanites Revealed (text key `STH_hero_leader.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_strangeNewWorld1` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld1.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

A mysterious presence living on \[Root.capital_scope.GetName\] has come forward, for thousands of years, the alien Lanthanites have been living amongst our people, undetected and unobserved... they now feel the time is right to reveal their society and are asking to join us formally.

## Trigger Conditions

The event can only fire if:

- Years passed: at least 80
- Is an Earth story empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Lanthanites Revealed"*

## Options (3)

1. They are welcome to remain with us.
2. How dare they, but we need new slaves!
3. They have no place here.

## Option 1 of 3: They are welcome to remain with us.

Button text key: `STH_hero_leader.60.a`

### Shows if

The option is only shown if:

- Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - **Create a new species:**
    - Name: Lanthanite
    - Class: Humanoid
    - Portrait: Human
    - Homeworld: THIS
    - Namelist: MAM1
    - **Traits:**
      - Trait: Intelligent
      - Trait: Charismatic
      - Trait: Natural Sociologists
      - Ideal Planet Class: Class M-O (Temperate)
    - **Effect:**
      - Remember this globally as target *"lanthaniteSpecies"*
  - **Create Pop Group:**
    - Species: Event Target:LanthaniteSpecies
    - `size = 100`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
- ***Behind the scenes:***
  - Trigger event [STH_hero_leader.61](https://www.stnewhorizons.org/ai/events/STH_hero_leader.61.md) after 60 days (random delay up to 10 days)

### Triggers events

- [I'm a Lanthanite. I've lived for thousands of years](https://www.stnewhorizons.org/ai/events/STH_hero_leader.61.md) (`STH_hero_leader.61`)

## Option 2 of 3: How dare they, but we need new slaves!

Button text key: `STH_hero_leader.60.b`

### Shows if

The option is only shown if:

- Country flag *"terran_empire"* is set OR Country flag *"confederacy_of_earth"* is set OR Country flag *"terra_prime"* is set

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - **Create a new species:**
    - Name: Lanthanite
    - Class: Humanoid
    - Portrait: Human
    - Homeworld: THIS
    - Namelist: MAM1
    - **Traits:**
      - Trait: Intelligent
      - Trait: Charismatic
      - Trait: Natural Sociologists
      - Ideal Planet Class: Class M-O (Temperate)
    - **Effect:**
      - Remember this globally as target *"lanthaniteSpecies"*
  - **Create Pop Group:**
    - Species: Event Target:LanthaniteSpecies
    - `size = 100`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
  - **Last Created Species:**
    - **Set Citizenship Type:**
      - Type: Slaves
      - Empire: Root.Owner

## Option 3 of 3: They have no place here.

Button text key: `STH_hero_leader.60.c`

## Triggers (1)

Events this event fires:

- [I'm a Lanthanite. I've lived for thousands of years](https://www.stnewhorizons.org/ai/events/STH_hero_leader.61.md) (`STH_hero_leader.61`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Lanthanites Revealed](https://www.stnewhorizons.org/ai/events/STH_hero_leader.60.md) (`STH_hero_leader.60`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Lanthanites Revealed](https://www.stnewhorizons.org/ai/events/STH_hero_leader.60.md) (`STH_hero_leader.60`) <- **this event**
- depth 1: [I'm a Lanthanite. I've lived for thousands of years](https://www.stnewhorizons.org/ai/events/STH_hero_leader.61.md) (`STH_hero_leader.61`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
