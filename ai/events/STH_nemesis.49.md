# Romulan Backup arrives

- **Type:** Event
- **ID:** `STH_nemesis.49`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.49](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Romulan Backup arrives (text key `STH_nemesis.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanTNG` ([image](https://www.stnewhorizons.org/pictures/romulanTNG+Era.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

As the battle was beginning to intensify, a new fleet decloaked ready to join the battle. A young romulan Subcommander named Donatra hailed the \[Root.GetName\] fleet.

It seems the Romulan's see this as an internal matter and Donatra and her fleet have been sent to see that the matter remains discreet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Nemesis Battle
  - Remember this as target *"nemesis_battle"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:RomulanSpecies
    - Name: Donatra
    - +4 Skill
    - +25 Set Age
    - Gender: Female
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Unyielding
      - Trait: Wizkid
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"donatra_leader"*
      - Change Leader Portrait: CharDonartra
- **The newly created leader:**
  - Remember this as target *"donatra_leader"*
- Spawn Donatra Fleet 1: **yes**
- **The newly created fleet:**
  - Assign leader: Target "donatra leader"

## Options (1)

1. We owe you a bottle of Romulan Ale.

## Option 1 of 1: We owe you a bottle of Romulan Ale.

Button text key: `STH_nemesis.49.a`

## Triggered By (2)

Events that fire this event:

- [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md) (`STH_nemesis.47`) - via option 1 "Battle Stations."
- [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md) (`STH_nemesis.48`) - via option 1 "Battle Stations."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_nemesis.43`](https://www.stnewhorizons.org/ai/events/STH_nemesis.43.md)
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.47.md) (`STH_nemesis.47`)
- depth 1: [Nemesis - Battle at \[nemesis_battle.GetName\]](https://www.stnewhorizons.org/ai/events/STH_nemesis.48.md) (`STH_nemesis.48`)
- depth 2: [Romulan Backup arrives](https://www.stnewhorizons.org/ai/events/STH_nemesis.49.md) (`STH_nemesis.49`) <- **this event**

## Flags set by this event

`donatra_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
