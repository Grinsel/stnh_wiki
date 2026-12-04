# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.88`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.88](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.88)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.88.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseNorthStar2` ([image](https://www.stnewhorizons.org/pictures/northStar2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

With the Xindi crisis at a conclusion, the future of the Skagaran and \[Root.GetSpeciesName\] population on the world now known as North Star must be resolved.

## Trigger Conditions

The event can only fire if:

- Target "north star confederation" exists

## Options (4)

1. Leave the colony to its own development.
2. Relocate both communities.
3. Relocate the Human population.
4. Support the colony's independent development.

## Option 1 of 4: Leave the colony to its own development.

Button text key: `STH_united_earth_story.88.a`

## Option 2 of 4: Relocate both communities.

Button text key: `STH_united_earth_story.88.b`

### Requires

The option can only be picked if:

- **For any owned planet where:**
  - Free housing: more than 0

### Effects

- ***Behind the scenes:***
  - **The root scope -> The source's source:**
    - **Every Owned Pop Group:**
      - **The root scope:**
        - **Pick a random owned planet:**
          - **Where:**
            - Is a colony
            - Free housing: more than 0
          - Remember this as target *"resettlePlanet"*
      - **Resettle Pop Group:**
        - $CURRENT$: This
        - planet: Event Target:ResettlePlanet
        - +100 Amount
- **Target "xindi probe leader":**
  - +100 Add Experience

## Option 3 of 4: Relocate the Human population.

Button text key: `STH_united_earth_story.88.c`

### Requires

The option can only be picked if:

- **For any owned planet where:**
  - Free housing: more than 0

### Effects

- ***Behind the scenes:***
  - **The root scope -> The source's source:**
    - **Every Owned Pop Group:**
      - **Where:**
        - Species class is **HUM**
      - **The root scope:**
        - **Pick a random owned planet:**
          - **Where:**
            - Is a colony
            - Free housing: more than 0
          - Remember this as target *"resettlePlanet"*
      - **Resettle Pop Group:**
        - $CURRENT$: This
        - planet: Event Target:ResettlePlanet
        - +100 Amount
- **Target "xindi probe leader":**
  - +100 Add Experience

## Option 4 of 4: Support the colony's independent development.

Button text key: `STH_united_earth_story.88.d`

### Effects

- **Target "north star confederation":**
  - Set Country Type: Fail text
  - Force Add Civic: Domestic Focus
  - **Set Subject Of:**
    - Who: Root
    - Preset: Protectorate
  - **The capital planet:**
    - Create Correct Outpost Planetscope: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md)
- depth 1: [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.88.md) (`STH_united_earth_story.88`) <- **this event**
- depth 2: [`STH_united_earth_story.96`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.96.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
