# The Mycelial Network

- **Type:** Event
- **ID:** `STH_federation_story.799`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.799](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.799)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Mycelial Network (text key `STH_federation_story.800.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Efforts to research the transportation potential of the Mycelial Network have proven somewhat successful. Three ships have been designed and built to exploit the system. The Crossfield, Glenn and Discovery.

While the Crossfield has been consigned to storage following early indications that the flaws in the construction process would result in catastrophic failure on activation of what the Starfleet Corps of Engineering have named the 'Spore Drive', the Discovery and Glenn have been approved for limited deployment and ongoing testing.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Michael Burnham
  - Gender: Female
  - +21 Set Age
  - +2 Skill
  - Background Ethic: Egalitarian
  - Custom Catch Phrase: Let's Fly.
  - Custom Description: Captain Michael Burnham was a female 23rd century Human Starfleet officer raised on Vulcan by Ambassador Sarek and Amanda Grayson following the death of her parents.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Hero
    - Trait: Logician
  - **Effect:**
    - Set leader flag *"mburnham"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Michael Burnham
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Science Officer
    - **Change Leader Birthday:**
      - BIRTHDAY: 2226
- **The newly created leader:**
  - Remember this globally as target *"leader_burnham"*
- **Create a new fleet:**
  - Name: USS Discovery
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - Set Fleet Stance: Passive
    - **Create a new ship:**
      - Name: Discovery NCC-1031
      - Random Existing Design: Exploratory Starship I
      - Graphical Culture: In Federation
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"USS_discovery"*
        - Apply modifier **"Dedicated Named Vessel"** for -1 days
        - Apply modifier **"TOS"** for -1 days
        - Set ship flag *"legend_discovery"*
        - Set ship flag *"legend_ship"*
        - Set Ship Registry: **no**
        - Set ship flag *"preset_reg"*
    - **Set Location:**
      - **Target:** root.capital_scope
      - +5 Distance
      - +0 Angle
- **The newly created fleet:**
  - Assign leader: Target "leader burnham"
- **Create a new fleet:**
  - Name: USS Glenn
  - **Settings:**
    - Can Change Composition: **no**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: Glenn NCC-1030
      - Design: Crossfield
      - Graphical Culture: In Federation
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"USS_glenn"*
        - Apply modifier **"Hero Vessel"** for -1 days
        - Set Ship Registry: **no**
        - Set ship flag *"preset_reg"*
    - **Set Location:**
      - **Target:** root.capital_scope
      - +10 Distance
      - +60 Angle
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"USS_glenn"* is set
  - Apply modifier **"Spore Drive Navigator"** for -1 days
  - Set ship flag *"sh_spore_drive_navigator"*
  - Remember this globally as target *"spore_drive_ship_tardigrade"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"USS_discovery"* is set
    - **None of these:**
      - Has active modifier **Spore Drive Navigator**
      - Ship flag *"sh_spore_drive_navigator"* is set
  - Remember this globally as target *"spore_drive_ship_no_tardigrade"*
  - Set ship flag *"spore_drive_ship_no_tardigrade"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.800.a`

## Triggered By (1)

Events that fire this event:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`) - via option 3 "Research the drive system. (Science Version)"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`)
- depth 7: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.799.md) (`STH_federation_story.799`) <- **this event**

## Flags set by this event

`legend_discovery`, `legend_ship`, `mburnham`, `preset_reg`, `sh_spore_drive_navigator`, `spore_drive_ship_no_tardigrade`, `sthero`, `USS_discovery`, `USS_glenn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
