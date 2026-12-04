# Transporter Accident

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.69`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.69](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.69)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Transporter Accident (text key `STH_MirrorUniverse_event.69.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mirrorMirror1` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror1.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Captain \[Root.GetLeaderName\] and the away team have so far failed to persuade the \[terran_mirrorMirror_colony_species.GetName\] to surrender the dilithium deposits. However, an approaching ion storm has made it necessary that they return to the ship at once.

With the rapidly increasing interference, the transporter chief nearly loses the away team's transporter patterns, but is able to beam Captain \[Root.GetLeaderName\] and the away team up to the \[Root.GetName\] safely.

Following their return, Captain \[Root.GetLeaderName\] and the members of the away team appear to be acting strangely, trying to resolve disputes between the crew using diplomacy and logic. They then arouse suspicion by refusing to attack \[terran_mirrorMirror_colony_planet.GetName\] and destroy the surface and dilithium, as per orders.

The ship's Executive Officer, Commander \[terran_mirrorMirror_first_officer.GetName\] has become concerned that there may be something wrong with the away team and believes that they should be closely followed; if outside interference has affected the Captain and the away team, then they must be eliminated at all costs.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **IF:**
    - **Where:**
      - Country flag *"vulcans_freed"* is set
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:VulcanSpecies
      - +25 Set Age
      - Name:
      - Skill:
    - **The newly created leader:**
      - Set leader flag *"terran_mirrorMirror_first_officer"*
      - Remember this globally as target *"terran_mirrorMirror_first_officer"*
      - Gain trait: **Parallel Survivor**
      - Exile leader as: terran_mirrorMirror_first_officer
  - **IF:**
    - **Where:**
      - Country flag *"tellarites_freed"* is set
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:TellariteSpecies
      - +25 Set Age
      - Name:
      - Skill:
    - **The newly created leader:**
      - Set leader flag *"terran_mirrorMirror_first_officer"*
      - Remember this globally as target *"terran_mirrorMirror_first_officer"*
      - Gain trait: **Parallel Survivor**
      - Exile leader as: terran_mirrorMirror_first_officer
  - **IF:**
    - **Where:**
      - Country flag *"andorians_freed"* is set
    - **Randomly choose one of:**
      - **50:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:AndorianSpecies
          - +25 Set Age
          - Name:
          - Skill:
        - **The newly created leader:**
          - Set leader flag *"terran_mirrorMirror_first_officer"*
          - Remember this globally as target *"terran_mirrorMirror_first_officer"*
          - Gain trait: **Parallel Survivor**
          - Exile leader as: terran_mirrorMirror_first_officer
      - **50:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:AenarSpecies
          - Name:
          - Skill:
        - **The newly created leader:**
          - Set leader flag *"terran_mirrorMirror_first_officer"*
          - Remember this globally as target *"terran_mirrorMirror_first_officer"*
          - Gain trait: **Parallel Survivor**
          - Exile leader as: terran_mirrorMirror_first_officer

## Options (2)

1. Have the Captain followed.
2. Ignore behaviour and assume nothing is wrong.

## Option 1 of 2: Have the Captain followed.

Button text key: `STH_MirrorUniverse_event.69.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.70](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) after 1 days

### Triggers events

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)

## Option 2 of 2: Ignore behaviour and assume nothing is wrong.

Button text key: `STH_MirrorUniverse_event.69.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.71](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.71.md) after 1 days
    - **50:**
      - Trigger event [STH_MirrorUniverse_event.72](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.72.md) after 1 days

### Triggers events

- [Attempted Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.71.md) (`STH_MirrorUniverse_event.71`)
- [Disobeying Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.72.md) (`STH_MirrorUniverse_event.72`)

## Triggered By (1)

Events that fire this event:

- [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`) - via option 3 "Very well, you leave me no choice..."

## Triggers (3)

Events this event fires:

- [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`) - from option 1
- [Attempted Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.71.md) (`STH_MirrorUniverse_event.71`) - from option 2
- [Disobeying Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.72.md) (`STH_MirrorUniverse_event.72`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`) <- **this event**

## Flags set by this event

`terran_mirrorMirror_first_officer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
