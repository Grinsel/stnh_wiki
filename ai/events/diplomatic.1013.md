# Fleet Maneuvers: Promising Officer

- **Type:** Event
- **ID:** `diplomatic.1013`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1013](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Fleet Maneuvers: Promising Officer (text key `diplomatic.1013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_large_fleet` ([image](https://www.stnewhorizons.org/pictures/large_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

Captain \[exercise_officer.GetName\] of the \[officer_ship.GetName\] has shown a great deal of promise during the ongoing fleet exercises in the \[exercise_system.GetName\] system. The young officer has displayed initiative along with considerable leadership abilities, and the Admiralty has seen fit to immediately promote \[exercise_officer.GetHerHim\] to flag rank.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
  - Remember this as target *"officer_ship"*
- **Randomly choose one of:**
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Gale-Speed
        - Trait: Aggressive
    - **The newly created leader:**
      - Remember this as target *"exercise_officer"*
      - +32 Set Age
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Aggressive
        - Trait: Engineer
    - **The newly created leader:**
      - Remember this as target *"exercise_officer"*
      - +32 Set Age
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Fleet Logistician
        - Trait: Cautious
    - **The newly created leader:**
      - Remember this as target *"exercise_officer"*
      - +32 Set Age
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Scout
        - Trait: Trickster
    - **The newly created leader:**
      - Remember this as target *"exercise_officer"*
      - +32 Set Age

## Options (1)

1. The fleet is always in need of capable commanders.

## Option 1 of 1: The fleet is always in need of capable commanders.

Button text key: `diplomatic.1013.a`

**Tooltip:** *Commander \[exercise_officer.GetName\] is available for assignment.* (key `exercise_officer_tooltip`)

## Triggered By (1)

Events that fire this event:

- [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md)
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`)
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`)
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`) <- **this event**
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
