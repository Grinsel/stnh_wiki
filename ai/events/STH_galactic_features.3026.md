# An Appointment with Eternity

- **Type:** Event
- **ID:** `STH_galactic_features.3026`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3026](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** An Appointment with Eternity (text key `STH_galactic_features.3026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_stellar_cartography` ([image](https://www.stnewhorizons.org/pictures/stellar_cartography.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Having retrieved a lot of data from Dr.Soran's lab on the Observatory, the crew were able to plot a lot of data into the projected course of the Nexus Energy Ribbon.

It was clear that Soran was attempting to artificially alter the course of the ribbon by destroying stars to alter the gravitational influence within the sector.

Why Soran is so determined to return to the Nexus is unclear, but it seems he is willing to do whatever it takes to make this happen.

## Description variant 2 of 3

Having collected a fair amount of data, but not the full set the crew were able to determine that Soran is destroying stars in order to alter the course of the Nexus Energy Ribbon.

The missing telemetry data means that the exact location of the final star has not been calculated, but we have been able to narrow the search. We must investigate a location and hope that we are able to make it to the correct location on time.

## Description variant 3 of 3

With very little data collected from the Observatory, the crew have not been able to narrow down the location of the final star that Soran intends to destroy. The rogue scientist has a clear motive to return to the Nexus Energy ribbon by destroying stars to alter its course, but this still leaves a number of potential sites to which the Doctor could be heading.

With time against the crew there will be limited choices of destination that can be made before Soran is able to complete his plan.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Deneva Prime
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Bajor
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - **The planet:**
        - Has Carrier Flag: Planet Veridian III
    - **Modifier:**
      - `factor = 10`
      - **The star system:**
        - Star flag *"sth_primitive"* is set
  - **The planet:**
    - Set Carrier Flag: Generations Crash 1
  - Remember this as target *"generations_crash_1"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Deneva Prime
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Bajor
      - **The planet:**
        - Has Carrier Flag: Generations Crash 1
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - **The star system:**
        - Star flag *"sth_primitive"* is set
  - **The planet:**
    - Set Carrier Flag: Generations Crash 2
  - Remember this as target *"generations_crash_2"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Deneva Prime
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Bajor
      - **The planet:**
        - Has Carrier Flag: Generations Crash 1
      - **The planet:**
        - Has Carrier Flag: Generations Crash 2
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - **The star system:**
        - Star flag *"sth_primitive"* is set
  - **The planet:**
    - Set Carrier Flag: Generations Crash 3
  - Remember this as target *"generations_crash_3"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Deneva Prime
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Planet Weytahn
      - **The planet:**
        - Has Carrier Flag: Bajor
      - **The planet:**
        - Has Carrier Flag: Generations Crash 1
      - **The planet:**
        - Has Carrier Flag: Generations Crash 2
      - **The planet:**
        - Has Carrier Flag: Generations Crash 3
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - **The star system:**
        - Star flag *"sth_primitive"* is set
  - **The planet:**
    - Set Carrier Flag: Generations Crash 4
  - Remember this as target *"generations_crash_4"*

## Options (4)

1. Set course for \[generations_crash_2.GetName\].
2. Set course for \[generations_crash_1.GetName\].
3. Set course for \[generations_crash_3.GetName\].
4. Set course for \[generations_crash_4.GetName\].

## Option 1 of 4: Set course for \[generations_crash_2.GetName\].

Button text key: `STH_galactic_features.3026.b`

### Shows if

The option is only shown if:

- Country flag *"generations_2"* is set OR Country flag *"generations_3"* is set

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 2
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 2
    - **The planet:**
      - Set Carrier Flag: Generations Crash Selected

## Option 2 of 4: Set course for \[generations_crash_1.GetName\].

Button text key: `STH_galactic_features.3026.a`

### Shows if

The option is only shown if:

- Country flag *"generations_1"* is set OR Country flag *"generations_2"* is set OR Country flag *"generations_3"* is set

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 1
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 1
    - **The planet:**
      - Set Carrier Flag: Generations Crash Selected

## Option 3 of 4: Set course for \[generations_crash_3.GetName\].

Button text key: `STH_galactic_features.3026.c`

### Shows if

The option is only shown if:

- Country flag *"generations_3"* is set

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 3
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 3
    - **The planet:**
      - Set Carrier Flag: Generations Crash Selected

## Option 4 of 4: Set course for \[generations_crash_4.GetName\].

Button text key: `STH_galactic_features.3026.d`

### Shows if

The option is only shown if:

- Country flag *"generations_4"* is set

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 4
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 4
    - **The planet:**
      - Set Carrier Flag: Generations Crash Selected

## Triggered By (1)

Events that fire this event:

- [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`) - via option 1 "Head to Stellar Cartography."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`)
- depth 2: [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`)
- depth 2: [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`)
- depth 2: [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- depth 2: [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)
- depth 3: [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
