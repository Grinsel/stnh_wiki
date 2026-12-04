# Nemesis - Battle at \[nemesis_battle.GetName\]

- **Type:** Event
- **ID:** `STH_nemesis.48`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.48](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.48)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Nemesis - Battle at \[nemesis_battle.GetName\] (text key `STH_nemesis.48.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nemesisBattle` ([image](https://www.stnewhorizons.org/pictures/nemesisBattle.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

As \[nemesis_ship.GetName\] approaches the coordinates at \[nemesis_battle.GetName\] the astrometrical display flickers ominously, seeking clarity on the situation the communications officer explains that they are approaching a naturally occuring sensor blind spot and that should clear shortly. Spotting the danger quickly \[nemesis_leader.GetName\] calls out for Red Alert, shortly before torpedoes hammer into the ships hull. The fast escape means that the Scimitar was unable to call for any further Reman backup, but even on its own the deadly Reman Warbird poses a deadly adversary.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_battle_flag"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Nemesis Battle
  - Remember this as target *"nemesis_battle"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nemesis_leader"* is set
  - **The fleet:**
    - Set fleet flag *"nemesis_fleet"*
- **Create a new country:**
  - Name: Shinzon'S Reman Rebellion
  - Ship Prefix: IRW
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:RemanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan1.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - black
      - green
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"reman_rebellion_country"*
  - Remember this globally as target *"reman_rebellion_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - Establish Communications No Message: Root.Owner
  - Establish Communications No Message: Event Target:Romulan Star Empire
- **The newly created leader:**
  - Remember this as target *"shinzon_rebel_leader"*
- Spawn Scimitar Fleet 1: **yes**
- **The newly created fleet:**
  - Transfer ownership to: Target "reman rebellion country"
  - **Set Location:**
    - **Target:** event_target:nemesis_battle
    - +100 Distance
    - Angle:
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:HumanSpecies
      - Gender: Male
      - Name: Shinzon
      - +4 Skill
      - +27 Set Age
      - **Traits:**
        - Trait: Fleeting
        - Trait: Unyielding
      - **Effect:**
        - Change Leader Portrait: CharShinzon
  - Assign leader: last_created_leader
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_nemesis.47.a`

### Effects

- Trigger event [STH_nemesis.49](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) after 2 days

### Triggers events

- [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`)

## Triggered By (1)

Events that fire this event:

- [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md)
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md) (`STH_nemesis.47`)
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md) (`STH_nemesis.48`) <- **this event**
- depth 2: [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`)

## Flags set by this event

`nemesis_battle_flag`, `nemesis_fleet`, `reman_rebellion_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
