# STH_united_earth_story.1002

- **Type:** Event
- **ID:** `STH_united_earth_story.1002`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.1002](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_united_earth_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: North Star
  - **If the following is true:**
    - **Not:** Target "skagaranSpecies" exists
  - **Then do:**
    - **Create a new species:**
      - Name: Skagaran
      - Class: Humanoid
      - Portrait: Skagaran
      - Namelist: Human
      - **Traits:**
        - Trait: Survivors
        - Trait: Sedentary
        - Trait: Fragmented Society
        - Ideal Planet Class: Class M-H (Torrid)
      - **Effect:**
        - Remember this globally as target *"skagaranSpecies"*
        - Set species flag *"skagaranSpecies"*
  - Ensure Human Exist: **yes**
  - **Create a new country:**
    - Name: North Star Confederation
    - Type: Primitive
    - Ignore Initial Colony Error: **yes**
    - **Civics:**
      - Civic: Frontier Spirit
      - Civic: Way of the Gun
    - Authority: Oligarchic
    - Auto Delete: **no**
    - Name List: Human
    - **Ethos:**
      - Ethic: Militarist
      - Ethic: Fanatic Materialist
    - Species: Event Target:HumanSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: North Star.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - red
        - red
        - null
        - null
    - Ship Prefix: NSV
    - **Effect:**
      - Set Graphical Culture: Generic 01
      - Set country flag *"north_star_confederation"*
      - Set country flag *"alpha_beta_empire"*
      - Set country flag *"init_spawned"*
      - Set country flag *"no_spawn"*
      - Set country flag *"sth_event_country"*
      - Remember this globally as target *"north_star_confederation"*
      - Set country flag *"sth_event_country"*
  - Transfer ownership to: Target "north star confederation"
  - Set Capital: **yes**
  - **Create Pop Group:**
    - Species: Event Target:HumanSpecies
    - `size = 800`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
      - Set Pop Group Flag: Cowboy Pop
  - **Create Pop Group:**
    - Species: Event Target:SkagaranSpecies
    - `size = 300`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
  - Build: **Regional Capitals**
  - Build: **Saloon**
  - Build: **Ranch**
  - Build: **Ranch**
  - Add deposit: **Open Plains**
  - Add deposit: **North Star**
  - **Target "north star confederation":**
    - **The capital planet:**
      - Rename to **"North Star"**
    - **If the following is true:**
      - Global flag *"northStarRaceWar"* is set
    - **Then do:**
      - **Every Owned Pop Group:**
        - Kill Single Pop: **yes**
    - **Establish Contact:**
      - Who: Event Target:United Earth
- **Target "united earth":**
  - Establish Communications No Message: Event Target:North Star Confederation
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Trigger event [STH_united_earth_story.88](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.88.md) after 45 days (random delay up to 5 days)
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Trigger event [STH_united_earth_story.96](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.96.md) after 2 days (random delay up to 5 days)

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.88.md) (`STH_united_earth_story.88`) - from the event's own effects (not a specific option)
- [`STH_united_earth_story.96`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.96.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md)
- depth 1: [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md) <- **this event**
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.88.md) (`STH_united_earth_story.88`)
- depth 2: [`STH_united_earth_story.96`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.96.md)

## Flags set by this event

`alpha_beta_empire`, `init_spawned`, `no_spawn`, `north_star_confederation`, `skagaranSpecies`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
