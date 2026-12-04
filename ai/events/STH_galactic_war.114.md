# Battle of the Binary Stars

- **Type:** Event
- **ID:** `STH_galactic_war.114`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.114](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Battle of the Binary Stars (text key `STH_galactic_war.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_binary_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our attempt to open peaceful communications with the Klingons has been met with open hostility and the start of an attack on our fleets led by an individuals named T'Kuvma, we must send reinforcements and end this attack against our ships immediately.

## Description variant 2 of 2

Our fleets have opened fire as part of a preemptive strike against the Klingons and the situation has escalated into open conflict. The Klingons are led by an individual named T'Kuvma, we should focus on ending the threat he poses as soon as we can.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "klingon empire" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Remember this globally as target *"klingon_empire"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Light Of Kahless
  - Remember this as target *"light_of_kahless_spawn"*
- **Create a new country:**
  - Name: House Of T'Kuvma
  - Name List: Klingon
  - Species: Event Target:KlingonSpecies
  - Type: Warriors Of Kahless
  - **Flag:**
    - **Background:**
      - Category: Trek Houses
      - File: Ho Tkuvma.Dds
    - **Colors:**
      - black
      - black
      - null
      - null
  - **Effect:**
    - Set country flag *"house_of_tkuvma_rebellion"*
    - Remember this globally as target *"house_of_tkuvma_rebellion"*
    - Set country flag *"sth_event_country"*
    - **Set Subject Of:**
      - Who: Event Target:Klingon Empire
      - Preset: Preset Klingon House Controller
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - Establish Communications No Message: Event Target:Klingon Empire
    - Establish Communications No Message: Event Target:United Federation Of Planets

## Options (1)

1. Battle Stations!

## Option 1 of 1: Battle Stations!

Button text key: `STH_galactic_war.114.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"house_of_tkuvma_rebellion"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:KlingonSpecies
    - Name: Voq
    - Gender: Male
    - +21 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Bloodthirsty
      - Trait: House of T'kuvma
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"voqLeader"*
      - Kdf Hero Recruit Message: **yes**
      - Change Leader Portrait: CharVoq
  - **The newly created leader:**
    - Remember this globally as target *"voqLeader"*
- **Create a new fleet:**
  - Name: The Ship Of The Dead Fleet
  - **Settings:**
    - Uses Naval Capacity: **no**
    - Can Change Composition: **no**
  - **Effect:**
    - Transfer ownership to: Target "klingon empire"
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Raider
      - Graphical Culture: Klingon Houses
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Raider
      - Graphical Culture: Klingon Houses
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Raider
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Battlecruiser
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Warship
      - Graphical Culture: Klingon
    - Set Location: Event Target:Light Of Kahless Spawn
- **The newly created fleet:**
  - Transfer ownership to: Target "house of tkuvma rebellion"
  - Set fleet flag *"klingon_battle_of_binary_fleet_1"*
  - Set Leader: Event Target:VoqLeader
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_galactic_war.115](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) after 2 days
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"ship_of_dead_fleet"* is set
    - Transfer ownership to: Target "house of tkuvma rebellion"
    - Set Location: Event Target:Light Of Kahless Spawn
    - Set fleet flag *"tkuvma_fleet"*
- ***Behind the scenes:***
  - Set global flag *"battle_of_the_binary"*
  - Trigger event [STH_galactic_war.116](https://www.stnewhorizons.org/ai/events/STH_galactic_war.116.md) after 2 days

### Triggers events

- [Fleets flock to T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) (`STH_galactic_war.115`)
- [`STH_galactic_war.116`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.116.md)

### Flags set

`battle_of_the_binary`, `klingon_battle_of_binary_fleet_1`, `tkuvma_fleet`, `voqLeader`

## Triggered By (1)

Events that fire this event:

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) (`STH_galactic_war.111`) - via option 1 "Open Fire.", option 2 "We come in peace."

## Triggers (2)

Events this event fires:

- [Fleets flock to T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) (`STH_galactic_war.115`) - from option 1
- [`STH_galactic_war.116`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.116.md) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)
- depth 5: [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`)
- depth 6: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) (`STH_galactic_war.111`)
- depth 7: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`) <- **this event**

## Flags set by this event

`battle_of_the_binary`, `house_of_tkuvma_rebellion`, `klingon_battle_of_binary_fleet_1`, `sth_event_country`, `tkuvma_fleet`, `voqLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
