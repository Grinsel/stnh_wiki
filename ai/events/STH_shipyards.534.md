# A new ship has been commissioned

- **Type:** Event
- **ID:** `STH_shipyards.534`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.534](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.534)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** A new ship has been commissioned (text key `STH_hero_ship_design.generic.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

Once in a while a ship leaves drydock ready to weave its destiny amongst the stars. Such a ship has now been commissioned and is ready to make history; a new legend has begun...

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Michael Burnham
  - Gender: Female
  - +27 Set Age
  - +2 Skill
  - Background Ethic: Egalitarian
  - Custom Catch Phrase: Let's Fly.
  - Custom Description: Captain Michael Burnham was a female 23rd century Human Starfleet officer raised on Vulcan by Ambassador Sarek and Amanda Grayson following the death of her parents.
  - **Traits:**
    - Trait: Hero
    - Trait: Wizkid
  - **Effect:**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"mburnham"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Michael Burnham
    - Hero Recruit Message: **yes**
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Science Officer
    - **Change Leader Birthday:**
      - BIRTHDAY: 2226
- **The newly created leader:**
  - Remember this globally as target *"leader_burnham"*
- **Create a new fleet:**
  - Name: USS Discovery NCC-1031
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - Set Fleet Stance: Passive
    - **Create a new ship:**
      - Name: USS Discovery NCC-1031
      - Random Existing Design: Exploratory Starship I
      - Graphical Culture: In Federation
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"USS_discovery"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_discovery"*
        - Apply modifier **"Hero Vessel"** for -1 days
        - Apply modifier **"Dedicated Named Vessel"** for -1 days
        - Set Ship Registry: **no**
        - Set ship flag *"preset_reg"*
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +5 Distance
      - +0 Angle
- **The newly created fleet:**
  - Assign leader: Target "leader burnham"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"disco_complete"*
- Trigger event [STH_hero_age.18](https://www.stnewhorizons.org/ai/events/STH_hero_age.18.md) after 21000 days (random delay up to 100 days)

### Triggers events

- [`STH_hero_age.18`](https://www.stnewhorizons.org/ai/events/STH_hero_age.18.md)

### Flags set

`disco_complete`

## Triggered By (1)

Events that fire this event:

- [Desperate Times](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) (`STH_federation_story.700`) - via option 4 "Some research is too dangerous. (Science version)"

## Triggers (1)

Events this event fires:

- [`STH_hero_age.18`](https://www.stnewhorizons.org/ai/events/STH_hero_age.18.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`)
- depth 7: [Desperate Times](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) (`STH_federation_story.700`)
- depth 8: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.534.md) (`STH_shipyards.534`) <- **this event**

## Flags set by this event

`disco_complete`, `fixPortrait`, `legend_discovery`, `legend_ship`, `mburnham`, `preset_reg`, `sthero`, `USS_discovery`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
