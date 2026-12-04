# Wrong Choice of Planet

- **Type:** Event
- **ID:** `STH_galactic_features.3029`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3029](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3029)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Wrong Choice of Planet (text key `STH_galactic_features.3029.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nexus` ([image](https://www.stnewhorizons.org/pictures/nexus_1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Arriving at the planet and running a full scan it is clear to the crew that they have made the wrong choice and Soran and his weapon are not on the planet. Judging by the amount of time remaining we will have one final chance to pick the right location and stop the Doctor.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Generations Crash 1
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash Selected
  - Remember this as target *"generations_crash_1"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Generations Crash 2
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash Selected
  - Remember this as target *"generations_crash_2"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Generations Crash 3
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash Selected
  - Remember this as target *"generations_crash_3"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Generations Crash 4
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash Selected
  - Remember this as target *"generations_crash_4"*

## Options (4)

1. Set course for \[generations_crash_1.GetName\].
2. Set course for \[generations_crash_2.GetName\].
3. Set course for \[generations_crash_3.GetName\].
4. Set course for \[generations_crash_4.GetName\].

## Option 1 of 4: Set course for \[generations_crash_1.GetName\].

Button text key: `STH_galactic_features.3029.a`

### Shows if

The option is only shown if:

- Target "generations crash 1" exists

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 1
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 1
    - Set Carrier Flag: Generations Crash Selected

## Option 2 of 4: Set course for \[generations_crash_2.GetName\].

Button text key: `STH_galactic_features.3029.b`

### Shows if

The option is only shown if:

- Target "generations crash 2" exists

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 2
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 1
    - Set Carrier Flag: Generations Crash Selected

## Option 3 of 4: Set course for \[generations_crash_3.GetName\].

Button text key: `STH_galactic_features.3029.c`

### Shows if

The option is only shown if:

- Target "generations crash 3" exists

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 3
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 3
    - Set Carrier Flag: Generations Crash Selected

## Option 4 of 4: Set course for \[generations_crash_4.GetName\].

Button text key: `STH_galactic_features.3029.d`

### Shows if

The option is only shown if:

- Target "generations crash 4" exists

### Effects

- **Enable special project:**
  - Name: Possible location of Star Destruction
  - Location: Event Target:Generations Crash 4
- ***Behind the scenes:***
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Generations Crash 4
    - Set Carrier Flag: Generations Crash Selected

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md)
- depth 1: [Failed to Reach Soran in Time](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3028.md) (`STH_galactic_features.3028`)
- depth 1: [Wrong Choice of Planet](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3029.md) (`STH_galactic_features.3029`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
