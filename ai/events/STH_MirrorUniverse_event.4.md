# Rebellion!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.4`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Rebellion! (text key `STH_MirrorUniverse_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_rebels_attack_empire` ([image](https://www.stnewhorizons.org/pictures/rebels_attack_empire.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The \[Root.GetName\] has been oppressing the alien races they've subjugated for too long and they are now beginning to rise up against their \[Root.GetSpeciesName\] masters in the \[coalition_of_hope.Capital.GetName\] system.

The planet has been taken over by these rebellious aliens and they have ships in orbit ready to strike against the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Create Rebels:**
    - Name: Coalition of Hope
    - Authority: Democratic
    - Civics:
    - Species: Event Target:VulcanSpecies
    - **Ethos:**
      - Ethic: Xenophile
      - Ethic: Militarist
      - Ethic: Egalitarian
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Coalition Of Hope.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - blue
        - blue
        - null
        - null
    - Released From Country: Root
    - Name List: Vulcan
    - **Effect:**
      - Remember this globally as target *"coalition_of_hope"*
      - Set country flag *"coalition_of_hope"*
      - Set Graphical Culture: Vulcan 01
      - Set Country Type: Fail text
      - Medium Economy Bundle: **yes**
      - **The root scope -> The source:**
        - Transfer ownership to: Target "coalition of hope"
        - Transfer control to: Target "coalition of hope"
        - Remember this as target *"alien_rebellion_planet"*
        - **The star system:**
          - **If the following is true:**
            - starbase exists
          - **Then do:**
            - **Starbase:**
              - Transfer ownership to: Target "coalition of hope"
      - **The root scope -> The source's source:**
        - Transfer ownership to: Target "coalition of hope"
        - Transfer control to: Target "coalition of hope"
        - **The star system:**
          - **If the following is true:**
            - starbase exists
          - **Then do:**
            - **Starbase:**
              - Transfer ownership to: Target "coalition of hope"
      - Establish Communications No Message: Event Target:Terran Empire
      - Establish Communications No Message: Event Target:Andorian Empire
      - Establish Communications No Message: Event Target:Tellarian Technocracy
      - Establish Communications No Message: Event Target:Vulcan High Command
      - Establish Communications No Message: Event Target:Denobulan Unity
      - **Give Technology:**
        - Tech: Advanced Field Manipulations
        - Message: **no**
      - **Give Technology:**
        - Tech: Defensive Force Fields
        - Message: **no**
      - **Give Technology:**
        - Tech: YPS Antimatter Intermix Warp Reactor
        - Message: **no**
      - **Give Technology:**
        - Tech: Gravity Manipulations
        - Message: **no**
      - **Give Technology:**
        - Tech: Vulcan Gravimetric Sensor Techniques
        - Message: **no**
      - **Give Technology:**
        - Tech: Tellarite Force Field Techniques
        - Message: **no**
      - **Give Technology:**
        - Tech: Particle Phasers
        - Message: **no**
      - **Give Technology:**
        - Tech: Nadion Coherent Particle-Weaponry
        - Message: **no**
      - **Give Technology:**
        - Tech: Co-Efficient Phasers
        - Message: **no**
      - **Give Technology:**
        - Tech: Advanced Co-Efficient Phasers
        - Message: **no**
      - **Give Technology:**
        - Tech: Vulcan Expeditionary Group
        - Message: **no**
      - **Give Technology:**
        - Tech: Destroyer Blueprints
        - Message: **no**
      - Apply modifier **"Rebellion Advantage Naval Capacity Bonus"**
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:VulcanSpecies
        - Name:
        - Skill:
      - **The newly created leader:**
        - Remember this as target *"coalition_of_hope_leader"*
      - Assign leader: Target "coalition of hope leader"
      - **Create a new leader:**
        - Class: Scientist
        - Species: Event Target:TellariteSpecies
        - Name:
        - Skill:
        - **Effect:**
          - Set leader flag *"stnh_hero_leader"*
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:AndorianSpecies
        - Name:
        - Skill:
        - **Effect:**
          - Set leader flag *"stnh_hero_leader"*
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:TellariteSpecies
        - Name:
        - Skill:
        - **Effect:**
          - Set leader flag *"stnh_hero_leader"*
  - **Target "coalition of hope":**
    - Sth Effect Mu Start Rebel War: **yes**
    - **The root scope:**
      - Set country flag *"alien_rebellion_begun"*
      - Apply opinion modifier *"opinion_alien_rebels"* towards Target "coalition of hope"
    - **Create a new fleet:**
      - **Effect:**
        - Transfer ownership to: Target "coalition of hope"
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Science Ship
        - Set Location: Root.From
    - **Create a new fleet:**
      - **Effect:**
        - Transfer ownership to: Target "coalition of hope"
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Construction Ship
        - Set Location: Root.From
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:AndorianSpecies
      - Name:
      - +3 Skill
    - **Create a new fleet:**
      - Name: First Coalition Fleet
      - **Effect:**
        - Sth Effect Mu Rebel Fleet Setup: **yes**
        - Set Location: Root.From
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:VulcanSpecies
      - Name:
      - +3 Skill
    - **Create a new fleet:**
      - Name: Second Coalition Fleet
      - **Effect:**
        - Sth Effect Mu Rebel Fleet Setup: **yes**
        - Set Location: Root.Fromfrom
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:TellariteSpecies
      - Name:
      - +3 Skill
    - **Create a new fleet:**
      - Name: Third Coalition Fleet
      - **Effect:**
        - Sth Effect Mu Rebel Fleet Setup: **yes**
        - Set Location: Root.Fromfrom
    - **Create a new fleet:**
      - Name: Fouth Coalition Fleet
      - **Effect:**
        - Sth Effect Mu Rebel Fleet Setup: **yes**
        - Set Location: Root.Fromfrom
    - **Create a new fleet:**
      - Name: Fifth Coalition Fleet
      - **Effect:**
        - Sth Effect Mu Rebel Fleet Setup: **yes**
        - Set Location: Root.Fromfrom
- **Target "coalition of hope":**
  - **Every Owned Starbase:**
    - Set starbase size: **Starbase (Level I)**
- Trigger event [STH_terran_story.100](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) after 180 days (random delay up to 180 days)

## Options (2)

1. Wipe these aliens out!
2. Become the \[coalition_of_hope.GetName\].

## Option 1 of 2: Wipe these aliens out!

Button text key: `STH_MirrorUniverse_event.4.a`

## Option 2 of 2: Become the \[coalition_of_hope.GetName\].

Button text key: `STH_MirrorUniverse_event.4.b`

### Effects

- **Target "coalition of hope":**
  - Set Player: Root
  - ***Behind the scenes:***
    - **Every Controlled Fleet:**
      - Clear Fleet Actions: This
    - Remove modifier **"Rebellion Advantage Naval Capacity Bonus"**
    - Apply modifier **"Rebellion Advantage Naval Capacity Bonus"** for 3650 days
  - Trigger event [STH_MirrorUniverse_event.60](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) after 2 days

### Triggers events

- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`)

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`) - from option 2
- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md)
- depth 1: [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`) <- **this event**
- depth 2: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`)

## Flags set by this event

`alien_rebellion_begun`, `coalition_of_hope`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
