# Friday's Child

- **Type:** Event
- **ID:** `STH_fridayschild.2`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.2](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** Friday's Child (text key `STH_fridayschild.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Description

Our long range scans have picked up an impressive supply of the mineral Topaline on the planet Capella IV. The planet is occupied by the primitive Capellan Tribes who have a complex set of Taboos and are quick to anger. The Capellans have had contact with space faring civilisations for many years now, yet have chosen to maintain their lifestyle.

We have been asked to dispatch a ship to secure this source of Topaline.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"fridays_child_started"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Capella
  - Remember this as target *"planet_capella"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is independent
    - **Any one of:**
      - Has **Militarist** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Fanatic Militarist** ethic
      - Has **Authoritarian** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Xenophobe** ethic
  - Set country flag *"fridays_child_rival"*
  - Remember this as target *"fridays_child_rival"*

## Options (3)

1. Secure the Topaline.
2. Secure the Topaline.
3. This is too much hassle.

## Option 1 of 3: Secure the Topaline.

Button text key: `STH_fridayschild.2.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Friday's Child
  - Location: Event Target:Planet Capella

## Option 2 of 3: Secure the Topaline.

Button text key: `STH_fridayschild.2.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Science Ship**
    - The leader exists
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 1`
        - **The leader:**
          - Has Total Skill: at least 3
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has Total Skill: at least 5
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1`
        - **The leader:**
          - Has trait **Spark of Genius**
      - **Modifier:**
        - `factor = 1`
        - **The leader:**
          - Has trait **Expertise: Voidcraft**
      - Trigger event [STH_fridayschild.4](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) after 3 days
    - **10:**
      - **Modifier:**
        - `factor = 1`
        - **The leader:**
          - Has Total Skill: at most 3
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has trait **Mad Doctor**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has trait **Spark of Insanity**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has trait **Spark of Madness**
      - Trigger event [STH_fridayschild.3](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) after 3 days
    - **5:**
      - Trigger event [STH_fridayschild.9](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) after 3 days
    - **5:**
      - Trigger event [STH_fridayschild.10](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) after 3 days

### Triggers events

- [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)

## Option 3 of 3: This is too much hassle.

Button text key: `STH_fridayschild.2.b`

## Triggered By (1)

Events that fire this event:

- [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`) - from option 2
- [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`) - from option 2
- [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`) - from option 2
- [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`) - from option 2

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`) <- **this event**
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

## Flags set by this event

`fridays_child_rival`, `fridays_child_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
