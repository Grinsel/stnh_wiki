# The Vaadwaur

- **Type:** Event
- **ID:** `STH_vaadwaur_story.123`
- **Listed in:** [Events > STH_vaadwaur_story](https://www.stnewhorizons.org/ai/events/groups/sth-vaadwaur-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.123](https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.123)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_vaadwaur_story` (faction: generic, category: story, 6 events)
- **Title:** The Vaadwaur (text key `STH_vaadwaur_story.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vaadwaurCity` ([image](https://www.stnewhorizons.org/pictures/vaadwaur_city.webp))
- **Source file:** `STH_vaadwaur_story_events.txt`

## Description

After accidentally triggering the revive sequence on a bank of stasis pods, the occupants have identified themselves as Vaadwaur. They claim to have been the victim of an extermination campaign against their species several centuries prior.

Apparently unknown to \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s team on \[From.Planet.GetName\], the Vaadwaur survivors have activated several tens of thousands of stasis pods and claimed ownership of the system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_vaadwaur_story.123.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: VaadwaurPrime
  - ***Behind the scenes:***
    - **Ensure Vaadwaur Exist:**
      - Homeworld: THIS
  - **Repeat while:**
    - `count = 5`
    - Add deposit: **Underground Stasis Pods**
  - **Repeat while:**
    - `count = 4`
    - Add deposit: **Underground Hangar Bays**
  - ***Behind the scenes:***
    - **Create a new country:**
      - Name: Vaadwaur Supremacy
      - Type: Fail text
      - Ignore Initial Colony Error: **yes**
      - **Civics:**
        - Civic: Warrior Culture
        - Civic: Police State
      - Authority: Dictatorial
      - Name List: Vaadwaur
      - **Ethos:**
        - Ethic: Militarist
        - Ethic: Xenophobe
        - Ethic: Authoritarian
      - Species: Event Target:VaadwaurSpecies
      - **Flag:**
        - **Icon:**
          - Category: Trek
          - File: Vaadwaur.Dds
        - **Background:**
          - Category: Backgrounds
          - File: Circle.Dds
        - **Colors:**
          - customcolor860
          - customcolor1301
          - null
          - null
      - Ship Prefix: VSV
      - **Effect:**
        - Set Graphical Culture: Vaadwaur 01
        - Set country flag *"vaadwaur_supremacy"*
        - Set country flag *"custom_start_screen"*
        - Set country flag *"generic_ent"*
        - Set country flag *"delta_empire"*
        - Set country flag *"init_spawned"*
        - Set country flag *"major_faction"*
        - Remember this globally as target *"vaadwaur_supremacy"*
        - Set country flag *"sth_event_country"*
  - **Create Colony:**
    - Owner: Event Target:Vaadwaur Supremacy
    - Species: Event Target:VaadwaurSpecies
  - Transfer ownership to: Target "vaadwaur supremacy"
  - ***Behind the scenes:***
    - **The newly created country:**
      - **Create a new leader:**
        - Class: Official
        - Name: Gaul
        - Species: Event Target:VaadwaurSpecies
        - +50 Set Age
        - +4 Skill
        - Gender: Male
      - **Create a new leader:**
        - Class: Commander
        - Name: Gedrin
        - Species: Event Target:VaadwaurSpecies
        - +25 Set Age
        - +3 Skill
        - Gender: Male
        - **Traits:**
          - Trait: Invader
          - Trait: Glory Seeker
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:VaadwaurSpecies
        - Name: Jisa
        - Gender: Female
        - +22 Set Age
        - +2 Skill
        - **Traits:**
          - Trait: Unyielding
          - Trait: Eager
        - **Effect:**
          - Recruitable: **no**
          - Recruitable: **yes**
          - Set leader flag *"gedrin"*
          - Hero Recruit Message: **yes**
      - **Create a new leader:**
        - Name:
        - Species: Event Target:VaadwaurSpecies
        - Class: Scientist
        - +3 Skill
      - **Create a new leader:**
        - Name:
        - Species: Event Target:VaadwaurSpecies
        - Class: Scientist
        - +3 Skill
      - **Create a new leader:**
        - Name:
        - Species: Event Target:VaadwaurSpecies
        - Class: Scientist
        - +3 Skill
      - **The capital planet:**
        - **The star system:**
          - **Starbase:**
            - **If the following is true:**
              - Has Starbase Size: fewer than starbase_starport
            - **Then do:**
              - Set starbase size: **Starbase (Level I)**
            - **Set Starbase Building:**
              - +1 Slot
              - Building: Crew Quarters
            - Transfer ownership to: Target "vaadwaur supremacy"
      - **Give Technology:**
        - Tech: Transorbital Fighter Craft
        - Message: **no**
      - **Give Technology:**
        - Tech: Gravity Manipulations
        - Message: **no**
      - **Give Technology:**
        - Tech: Renewable Energy
        - Message: **no**
      - **Give Technology:**
        - Tech: Defensive Force Fields
        - Message: **no**
      - **Give Technology:**
        - Tech: Space Superiority
        - Message: **no**
      - **Give Technology:**
        - Tech: Advanced Thermonuclear Warfare
        - Message: **no**
      - **Give Technology:**
        - Tech: Global Defense Initiative
        - Message: **no**
      - **Give Technology:**
        - Tech: Mind-Training Leadership Programs
        - Message: **no**
      - **Give Technology:**
        - Tech: Xeno-Archeology
        - Message: **no**
      - **Give Technology:**
        - Tech: Planetary Unification
        - Message: **no**
      - **Give Technology:**
        - Tech: Antimatter Spread
        - Message: **no**
      - **Give Technology:**
        - Tech: Mobile Air Defenses
        - Message: **no**
      - **Give Technology:**
        - Tech: Barystatic Atmospheric Filter
        - Message: **no**
      - **Give Technology:**
        - Tech: Advanced Scientific Method
        - Message: **no**
      - **Give Technology:**
        - Tech: Advanced Field Manipulations
        - Message: **no**
      - **Give Technology:**
        - Tech: Underspace Corridor Gateways
        - Message: **no**
      - **Give Technology:**
        - Tech: Stasis Pods
        - Message: **no**
      - **Give Technology:**
        - Tech: Space Combat Doctrines
        - Message: **no**
      - Remove modifier **"Equal Rights"**
      - Apply modifier **"AI Bonuses"** for -1 days
    - **Generate Starting Pops:**
      - +800 Pops Species 1
      - Pops Ethic 1: Authoritarian
    - **Generate Starting Pops:**
      - +700 Pops Species 1
      - Pops Ethic 1: Militarist
    - **Generate Starting Pops:**
      - +600 Pops Species 1
      - Pops Ethic 1: Xenophobe
    - **The owner:**
      - +0.033 Create Fleet From Naval Cap
    - Add district: **Underground City**
    - Build: **Life-Support Dome**
    - Build: **Regional Academy**
    - Build: **Frontier Hospital**
    - Apply modifier **"The Dragon's Teeth"** for 5 years
- **The owner:**
  - Establish Communications: Event Target:Vaadwaur Supremacy
- **Target "vaadwaur supremacy":**
  - **Set Closed Borders:**
    - Who: Root
    - Status: **no**
    - +1 Forced

### Flags set

`custom_start_screen`, `delta_empire`, `gedrin`, `generic_ent`, `init_spawned`, `major_faction`, `sth_event_country`, `vaadwaur_supremacy`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.121.md) (`STH_vaadwaur_story.121`)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.122.md) (`STH_vaadwaur_story.122`)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.123.md) (`STH_vaadwaur_story.123`) <- **this event**

## Flags set by this event

`custom_start_screen`, `delta_empire`, `gedrin`, `generic_ent`, `init_spawned`, `major_faction`, `sth_event_country`, `vaadwaur_supremacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
