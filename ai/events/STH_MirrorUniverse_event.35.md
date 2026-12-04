# New Intelligence

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.35`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.35](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** New Intelligence (text key `STH_MirrorUniverse_event.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tholian_base` ([image](https://www.stnewhorizons.org/pictures/tholian_base.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Imperial Starfleet Intelligence has finally learned of where the Tholians are keeping the futuristic ship, after previous attempts at locating the base have failed.

The base is heavily defended, so a sizable fleet will need to be sent to ensure that the ship is captured. Then the Rebellion will surely crumble at the feet of the \[terran_empire.GetName\]...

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
        - Set country flag *"sth_event_country"*
        - Set country flag *"tholian_base_faction"*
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
                - Id: Tholian.1.Trigger.5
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

1. Do not fail again!

## Option 1 of 1: Do not fail again!

Button text key: `STH_MirrorUniverse_event.35.a`

### Effects

- **If the following is true:**
  - **Not:** Event chain *"capture_defiant_chain"* is active
- **Then do:**
  - **Begin event chain:**
    - Event Chain: Capture Defiant Chain
    - **Target:** THIS
- **Enable special project:**
  - Name: Capture Starship
  - Location: Event Target:TholianBasePos
  - Owner: Root
- **Pick a random system:**
  - **Where:**
    - Star flag *"tholianScoutLoc"* is set
  - Remove star flag *"event_sealed"*
  - Remove modifier **"Sealed System"**
- **Pick a random system:**
  - **Where:**
    - Star flag *"tholianBaseLoc"* is set
  - Remove star flag *"event_sealed"*
  - Remove modifier **"Sealed System"**

## Triggered By (4)

Events that fire this event:

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`) - via option 2 "We can't afford to spare any ships..."
- [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`) - via option 1 "We must do better!"
- [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`) - via option 1 "We must do better!"
- [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`) - via option 1 "We must do better!"

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `capture_defiant_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_defiant_in_base2`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (17):** [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`), [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`), [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.15.md) (`STH_MirrorUniverse_event.15`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.16.md) (`STH_MirrorUniverse_event.16`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.36.md) (`STH_MirrorUniverse_event.36`), [Rebel Resolve](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.37.md) (`STH_MirrorUniverse_event.37`), [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`), [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.44.md) (`STH_MirrorUniverse_event.44`), [Failed Insurrection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.45.md) (`STH_MirrorUniverse_event.45`), [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`), [Failed Future](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.47.md) (`STH_MirrorUniverse_event.47`)

## Flags set by this event

`sth_event_country`, `tholian_base_faction`, `tholianBaseStation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
