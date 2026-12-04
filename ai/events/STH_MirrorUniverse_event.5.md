# Last Hope

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.5`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Last Hope (text key `STH_MirrorUniverse_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tholian_base` ([image](https://www.stnewhorizons.org/pictures/tholian_base.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Rebels have the \[Root.GetName\] outnumbered and outgunned. Defeat is inevitable, although \[Root.GetName\] Fleet Command does its best to put out propaganda to state otherwise. However, all may not be lost just yet...

An intelligence report has come in detailing an experiment a rogue Tholian faction has undertaken, whereby they managed to open an inter-dimensional rift and coax a starship through from another universe. Quantum dating of the hull has revealed that the ship is from a hundred years in the future. And most important of all - it's a \[Root.GetSpeciesName\] ship!

This could be the \[Root.GetName\]'s last hope. If the ship was captured and turned against the Rebels, the Rebellion may be finished and the \[Root.GetName\] stronger than ever!

**Condition** (this text is used if):

- Def War Exhaustion Sum: more than 50

## Description variant 2 of 2

While the Rebels have been on the defensive for much of the war, their efforts against the \[Root.GetName\] could still prevail, should another empire decide to take advantage of the situation and choose this moment to invade.

However, there may be a way to mitigate that risk...

An intelligence report has come in detailing an experiment a rogue Tholian faction has undertaken, whereby they've managed to open an inter-dimensional rift and coax a starship through from another universe. Quantum dating of the hull has revealed that the ship is from a hundred years in the future, and most important of all - it's a \[Root.GetSpeciesName\] ship!

This could be the \[Root.GetName\]'s best hope to ensure stability. If the ship was captured and turned against the Rebels, the Rebellion may be finished and the \[Root.GetName\] stronger than ever!

**Condition** (this text is used if):

- Def War Exhaustion Sum: fewer than 51

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"DefiantChainActive"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tholian_assembly"* is set
  - Remember this globally as target *"tholian_assembly"*

## Options (2)

1. Send a fleet at once!
2. We can't afford to spare any ships...

## Option 1 of 2: Send a fleet at once!

Button text key: `STH_MirrorUniverse_event.5.a`

### Effects

- ***Behind the scenes:***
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
        - Has Carrier Flag: TholianScoutLocPlanet
      - Remember this globally as target *"tholianScoutLoc"*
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
          - Remember this globally as target *"tholianScoutFaction"*
          - Set country flag *"tholian_scout_faction"*
          - Set country flag *"sth_event_country"*
      - **Target "tholianScoutFaction":**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:TholianSpecies
          - Name:
          - +1 Skill
        - **Create a new fleet:**
          - Name: Tholian Scout Ship
        - **The newly created fleet:**
          - Transfer ownership to: Target "tholianScoutFaction"
          - **Create a new ship:**
            - Name:
            - Design: Tholian Attack Ship
            - Graphical Culture: Tholian 01
            - Prefix: **no**
          - **The newly created ship:**
            - Set ship flag *"tholianScoutShip"*
            - +0.2 Set Disable At Health
          - Assign leader: last_created_leader
          - Set Location: Event Target:TholianScoutLoc
          - Remember this as target *"tholianScoutPos"*
          - Set Fleet Stance: Aggressive
          - Set Aggro Range Measure From: Self
          - +150 Set Aggro Range
          - **Queue Actions:**
            - **Repeat:**
              - **Find Closest Planet:**
                - **Trigger:**
                  - Id: Tholianscout.1.Trigger.7
                  - Is the same as Target "tholianScoutLoc"
                - **Found Planet:**
                  - Orbit Planet: THIS
                  - **Wait:**
                    - +50 Duration
  - **Otherwise:**
    - **Pick a random owned planet:**
      - **Spawn System:**
        - Min Distance: at least 15
        - Max Distance: at most 20
        - Initializer: Tholian Scout System Event Spawn
  - Trigger event [STH_MirrorUniverse_event.6](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.6.md)
- **Begin event chain:**
  - Event Chain: Capture Defiant Chain
  - **Target:** THIS
- **Enable special project:**
  - Name: Interrogate \[tholian_assembly.GetSpeciesName\]
  - Location: Event Target:TholianScoutPos
  - Owner: Root

### Triggers events

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.6.md) (`STH_MirrorUniverse_event.6`)

### Flags set

`sth_event_country`, `tholian_scout_faction`, `tholianScoutShip`

## Option 2 of 2: We can't afford to spare any ships...

Button text key: `STH_MirrorUniverse_event.5.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.35](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) after 365 days (random delay up to 180 days)

### Triggers events

- [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)

## Triggered By (4)

Events that fire this event:

- [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`) - via option 1 "This is a disaster!"
- [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md) - via its own effects (not a specific option)
- [`STH_terran_story.131`](https://www.stnewhorizons.org/ai/events/STH_terran_story.131.md) - via its own effects (not a specific option)
- [`STH_terran_story.132`](https://www.stnewhorizons.org/ai/events/STH_terran_story.132.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.6.md) (`STH_MirrorUniverse_event.6`) - from option 1
- [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`) - from option 2

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `capture_defiant_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_defiant_in_base2`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (17):** [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`), [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`), [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.15.md) (`STH_MirrorUniverse_event.15`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.16.md) (`STH_MirrorUniverse_event.16`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`), [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.36.md) (`STH_MirrorUniverse_event.36`), [Rebel Resolve](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.37.md) (`STH_MirrorUniverse_event.37`), [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`), [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.44.md) (`STH_MirrorUniverse_event.44`), [Failed Insurrection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.45.md) (`STH_MirrorUniverse_event.45`), [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`), [Failed Future](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.47.md) (`STH_MirrorUniverse_event.47`)

## Flags set by this event

`DefiantChainActive`, `sth_event_country`, `tholian_scout_faction`, `tholianScoutShip`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
