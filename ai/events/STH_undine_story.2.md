# Parasitic Lifeforms detected

- **Type:** Event
- **ID:** `STH_undine_story.2`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Parasitic Lifeforms detected (text key `STH_undine_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our scouting pods have picked up a new lifeform dwelling within our domain, these parasitic life forms are a threat to our biological mastery of our space as they appear to feed on the biomass and disrupting the balance of the fluid.

This insult to our dominance cannot stand.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled
- Galaxy Size: Milky Way Galaxy 1400+ Star Systems 89+ Empires Lore-Rich Static Galaxy The Official New Horizons Map: The entire Milky Way galaxy inside one epic map. OR Galaxy Size: Milky Way Galaxy (with Quadrants) 1400+ Star Systems 89+ Empires Lore-Rich Static Galaxy The Official New Horizons Map: The entire Milky Way galaxy inside one epic map. With quadrant barriers includes to divide the map. OR Galaxy Size: Milky Way Galaxy (Medium) 900+ Star Systems 30+ Empires Lore-Rich Static Galaxy The entire Milky Way inside a smaller epic map. OR Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map. OR Galaxy Size: Delta Quadrant 600+ Star Systems 18 Empires Lore-Rich Static Galaxy Fight the Borg, or play the Borg, in this map of the Delta Quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Advendinus Country: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Fluid Critter 1
  - Remember this as target *"dwellers_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Fluid Critter 2
  - Remember this as target *"dwellers_2"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Aundine
  - Remember this as target *"dwellers_3"*
  - Set Carrier Flag: Dwellers 3
- **Pick a random country:**
  - **Where:**
    - Country flag *"fluidic_dwellers"* is set
  - **Create a new fleet:**
    - Name: Fluidic Dwellers
    - **Effect:**
      - Transfer ownership to: Target "fluidic dwellers"
      - Set fleet flag *"undine_dwellers_1"*
      - **Repeat while:**
        - `count = 3`
        - **Create a new ship:**
          - Name:
          - Design: NAME Small Space Organism Zebra
      - **Repeat while:**
        - `count = 5`
        - **Create a new ship:**
          - Name:
          - Design: NAME Large Space Organism Zebra
      - +3 Set Formation Scale
      - Set Location: Event Target:Dwellers 1
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - +100 Set Aggro Range
  - **Create a new fleet:**
    - Name: Fluidic Dwellers
    - **Effect:**
      - Transfer ownership to: Target "fluidic dwellers"
      - Set fleet flag *"undine_dwellers_2"*
      - **Repeat while:**
        - `count = 3`
        - **Create a new ship:**
          - Name:
          - Design: NAME Small Space Organism Zebra
      - **Repeat while:**
        - `count = 5`
        - **Create a new ship:**
          - Name:
          - Design: NAME Large Space Organism Zebra
      - +3 Set Formation Scale
      - Set Location: Event Target:Dwellers 2
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - +100 Set Aggro Range
  - **Create a new fleet:**
    - Name: Fluidic Dwellers
    - **Effect:**
      - Transfer ownership to: Target "fluidic dwellers"
      - Set fleet flag *"undine_dwellers_3"*
      - **Repeat while:**
        - `count = 3`
        - **Create a new ship:**
          - Name:
          - Design: NAME Small Space Organism Zebra
      - **Repeat while:**
        - `count = 5`
        - **Create a new ship:**
          - Name:
          - Design: NAME Large Space Organism Zebra
      - +3 Set Formation Scale
      - Set Location: Event Target:Dwellers 3
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - +100 Set Aggro Range

## Options (1)

1. We shall find and destroy.

## Option 1 of 1: We shall find and destroy.

Button text key: `STH_undine_story.2.a`

### Effects

- Set country flag *"cleansing_the_fluidic_realm"*
- **Begin event chain:**
  - Event Chain: Master Of The Fluidic Chain
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.4](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) after 2160 days (random delay up to 30 days)

### Triggers events

- [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`)

### Flags set

`cleansing_the_fluidic_realm`

## Triggered By (1)

Events that fire this event:

- [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md)
- depth 1: [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`) <- **this event**
- depth 2: [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`)
- depth 3: [New bio-sculpting method found](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) (`STH_undine_story.10`)
- depth 3: [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md)
- depth 4: [`STH_undine_story.3000`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3000.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`cleansing_the_fluidic_realm`, `undine_dwellers_1`, `undine_dwellers_2`, `undine_dwellers_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
