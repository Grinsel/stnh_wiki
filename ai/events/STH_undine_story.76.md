# System Captured

- **Type:** Event
- **ID:** `STH_undine_story.76`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.76](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.76)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** System Captured (text key `STH_undine_story.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undine_bio` ([image](https://www.stnewhorizons.org/pictures/undine_bio.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our infestation virus worked exactly as planned, we have infested their planets and allowed the fluidic realm to push through the rift to convert and invade all aspects of their system. It now belongs to us and a statement has been made. We are the Undine and we will purge you.

The Weak shall perish and the strong will triumph.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Add Seen Bypass Type: Fluidic Rift
- Set country flag *"undine_purge_war"*
- Set global flag *"undine_purge_war"*
- Set country flag *"rift_event_spawn"* (10 days)
- **Pick a random system:**
  - **Where:**
    - Star flag *"borg_breach_1_system"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_b1"*
  - **Every System Planet:**
    - **Where:**
      - Habitable Planet: **yes**
    - Change Pc: Infested planet
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: Fluidic Space
    - Create P Red Space: **yes**
  - **Starbase:**
    - **The fleet:**
      - Destroy Fleet: This
  - **Create Starbase:**
    - Size: Starbase (Level III)
    - Owner: Event Target:Undine Vanguard
    - Module: Gun Battery
    - Module: Shipyard
    - Building: Facility Shield II
- **Pick a random system:**
  - **Where:**
    - Star flag *"delta_target_1_system"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_d1"*
  - **Every System Planet:**
    - **Where:**
      - Habitable Planet: **yes**
    - Change Pc: Infested planet
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: Fluidic Space
    - Create P Red Space: **yes**
  - **Starbase:**
    - **The fleet:**
      - Destroy Fleet: This
  - **Create Starbase:**
    - Size: Starbase (Level III)
    - Owner: Event Target:Undine Vanguard
    - Module: Gun Battery
    - Module: Shipyard
    - Building: Facility Shield II
- **Pick a random system:**
  - **Where:**
    - Star flag *"alphabeta_target_system_1_system"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_ab1"*
  - **Every System Planet:**
    - **Where:**
      - Habitable Planet: **yes**
    - Change Pc: Infested planet
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: Fluidic Space
    - Create P Red Space: **yes**
  - **Starbase:**
    - **The fleet:**
      - Destroy Fleet: This
  - **Create Starbase:**
    - Size: Starbase (Level III)
    - Owner: Event Target:Undine Vanguard
    - Module: Gun Battery
    - Module: Shipyard
    - Building: Facility Shield II
- **Pick a random system:**
  - **Where:**
    - Star flag *"alphabeta_target_system_3_system"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_ab3"*
  - **Every System Planet:**
    - **Where:**
      - Habitable Planet: **yes**
    - Change Pc: Infested planet
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: Fluidic Space
    - Create P Red Space: **yes**
  - **Starbase:**
    - **The fleet:**
      - Destroy Fleet: This
  - **Create Starbase:**
    - Size: Starbase (Level III)
    - Owner: Event Target:Undine Vanguard
    - Module: Gun Battery
    - Module: Shipyard
    - Building: Facility Shield II
- **Pick a random system:**
  - **Where:**
    - Star flag *"gamma_target_system_1_system"* is set
  - **Spawn Megastructure:**
    - Name: Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_g1"*
  - **Every System Planet:**
    - **Where:**
      - Habitable Planet: **yes**
    - Change Pc: Infested planet
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: Fluidic Space
    - Create P Red Space: **yes**
  - **Starbase:**
    - **The fleet:**
      - Destroy Fleet: This
  - **Create Starbase:**
    - Size: Starbase (Level III)
    - Owner: Event Target:Undine Vanguard
    - Module: Gun Battery
    - Module: Shipyard
    - Building: Facility Shield II

## Options (1)

1. Begin the Purge.

## Option 1 of 1: Begin the Purge.

Button text key: `STH_undine_story.73.a`

### Effects

- End event chain: *"the_weak_shall_perish_chain"*
- **Declare War:**
  - **Target:** event_target:delta_target_1
  - Attacker War Goal: Wg Undine Purge
- **Declare War:**
  - **Target:** event_target:borg_target_1
  - Attacker War Goal: Wg Undine Purge
- **Declare War:**
  - **Target:** event_target:gamma_target_1
  - Attacker War Goal: Wg Undine Purge
- **Declare War:**
  - **Target:** event_target:alpha_beta_target_1
  - Attacker War Goal: Wg Undine Purge
- **Declare War:**
  - **Target:** event_target:alpha_beta_target_3
  - Attacker War Goal: Wg Undine Purge
- Add Research Option: Fluidic Rift Generator
- **Add Tech Progress:**
  - Tech: Fluidic Rift Generator
  - +0.25 Progress

## Triggered By (1)

Events that fire this event:

- [The Rifts are open](https://www.stnewhorizons.org/ai/events/STH_undine_story.72.md) (`STH_undine_story.72`) - via option 4 "Rfits Opened."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Rifts are open](https://www.stnewhorizons.org/ai/events/STH_undine_story.72.md) (`STH_undine_story.72`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Rifts are open](https://www.stnewhorizons.org/ai/events/STH_undine_story.72.md) (`STH_undine_story.72`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) (`STH_undine_story.73`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) (`STH_undine_story.74`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) (`STH_undine_story.75`)
- depth 1: [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.76.md) (`STH_undine_story.76`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `the_weak_shall_perish_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (5):** [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) (`STH_undine_story.73`), [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) (`STH_undine_story.74`), [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) (`STH_undine_story.75`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`fluidic_rift`, `rift_event_spawn`, `undine_purge_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
