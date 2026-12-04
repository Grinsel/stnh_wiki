# No Deal

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.11`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** No Deal (text key `STH_MirrorUniverse_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:tholianBasePos`
- **Picture:** `sth_GFX_evt_tholian_torture` ([image](https://www.stnewhorizons.org/pictures/tholian_torture.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] decided to offer the \[tholian_assembly.GetSpeciesName\] the chance to voluntarily divulge the location of the \[tholian_assembly.GetSpeciesName\] Base. The \[tholian_assembly.GetSpeciesName\] was completely unwilling to even entertain this notion. So instead, \[Root.GetLeaderName\] went with the other option and ordered the temperature in the holding cell to be decreased.

After slowly decreasing the temperature in the holding cell until the \[tholian_assembly.GetSpeciesName\]'s exoskeleton started to fracture, the \[tholian_assembly.GetSpeciesName\] gave in and revealed the location of the base. \[Root.GetLeaderName\] then decided to not kill the \[tholian_assembly.GetSpeciesName\], as the \[Root.Owner.GetName\]'s scientists would no doubt be able to learn a great deal from the creature. As an extra precaution, \[Root.GetLeaderName\] also ordered that the \[tholian_assembly.GetSpeciesName\] be kept sedated as to not to try and escape or warn its people that they were on their way.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - Galaxy Size: Lore Milky Way Galaxy (mirror) Approx 3K+ Lore Star Systems 95+ Empires Mirror Universe Scenario A unique, scripted scenario: Experience the Mirror Universe alternative dimension, as played on a mirrored version of the 3K lore map. Your selected empire will automatically be converted into its mirror counterpart. Dev Note: Unlike the other Mirror Maps, this map does not reverse the star's coordinates.
  - **Then do:**
    - Ensure Tholian Exist: **yes**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"tholianScoutLoc"* is set
      - Remove star flag *"event_sealed"*
      - Remove modifier **"Sealed System"**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: TholianBaseLocPlanet
      - Remember this globally as target *"tholianBaseLoc"*
    - **Create a new country:**
      - Name: Tholian
      - Type: Faction
      - Species: Event Target:TholianSpecies
      - Name List: Tholian
      - **Flag:**
        - **Icon:**
          - Category: Trek
          - File: Tholian.Dds
        - **Background:**
          - Category: Backgrounds
          - File: 00 Solid.Dds
        - **Colors:**
          - green
          - green
          - null
          - null
      - **Effect:**
        - Set Graphical Culture: Tholian 01
        - Remember this globally as target *"tholianBaseFaction"*
        - Set country flag *"tholian_base_faction"*
        - Set country flag *"sth_event_country"*
    - **Target "tholianBaseFaction":**
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:TholianSpecies
        - Name:
        - +1 Skill
      - **Create a new fleet:**
        - Name: Tholian Defence Fleet
      - **The newly created fleet:**
        - Transfer ownership to: Target "tholianBaseFaction"
        - **Create a new ship:**
          - Name:
          - Design: Tholian Attack Ship
          - Graphical Culture: Tholian 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name:
          - Design: Tholian Attack Ship
          - Graphical Culture: Tholian 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name:
          - Design: Tholian Attack Ship
          - Graphical Culture: Tholian 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name:
          - Design: Tholian Attack Ship
          - Graphical Culture: Tholian 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name:
          - Design: Tholian Attack Ship
          - Graphical Culture: Tholian 01
          - Prefix: **no**
        - Assign leader: last_created_leader
        - Set Location: Event Target:TholianBaseLoc
        - Set Fleet Stance: Aggressive
        - Set Aggro Range Measure From: Self
        - +150 Set Aggro Range
        - **Queue Actions:**
          - **Repeat:**
            - **Find Closest Planet:**
              - **Trigger:**
                - Id: Tholian.1.Trigger.2
                - Is the same as Target "tholianBaseLoc"
              - **Found Planet:**
                - Orbit Planet: THIS
                - **Wait:**
                  - +20 Duration
      - **Create a new fleet:**
        - Name: Tholian Base
        - **Effect:**
          - Transfer ownership to: Target "tholianBaseFaction"
          - **Create a new ship:**
            - Name: Tholian Base
            - Design: Tholian Base
            - Graphical Culture: Pirate 01
            - Prefix: **no**
            - **Effect:**
              - Set ship flag *"tholianBaseStation"*
              - +0.2 Set Disable At Health
          - Set Location: Event Target:TholianBaseLoc
          - Remember this as target *"tholianBasePos"*
  - **Otherwise:**
    - **Pick a random owned planet:**
      - **Spawn System:**
        - Min Distance: at least 25
        - Max Distance: at most 30
        - Initializer: Tholian Base System Event Spawn

## Options (1)

1. Set course for the base!

## Option 1 of 1: Set course for the base!

Button text key: `STH_MirrorUniverse_event.11.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Capture Starship
    - Location: Event Target:TholianBasePos

## Triggered By (1)

Events that fire this event:

- [Interrogation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.9.md) (`STH_MirrorUniverse_event.9`) - via option 1 "Try to make a deal..."

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`)
- depth 3: [Interrogation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.9.md) (`STH_MirrorUniverse_event.9`)
- depth 4: [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.11.md) (`STH_MirrorUniverse_event.11`) <- **this event**

## Flags set by this event

`sth_event_country`, `tholian_base_faction`, `tholianBaseStation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
