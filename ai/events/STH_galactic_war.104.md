# T'Kuvma Rebels

- **Type:** Event
- **ID:** `STH_galactic_war.104`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.104](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** T'Kuvma Rebels (text key `STH_galactic_war.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_ship_of_the_dead_2` ([image](https://www.stnewhorizons.org/pictures/kdf_ship_dead_2.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Our attempts to kill T'Kuvma and his heretic House have failed and he has rebelled against his Empire and Chancellor, we cannot let this act of dishonour go unpunished, send the fleets to put this targ down.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "klingon empire" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Remember this globally as target *"klingon_empire"*
- Set country flag *"tkuvma_rebellion"*
- **Create a new country:**
  - Name: House Of T'Kuvma
  - Name List: Klingon
  - Species: Event Target:KlingonSpecies
  - Type: Pirate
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
    - Set country flag *"tkuvma_rebellion_country"*
    - Remember this globally as target *"house_of_tkuvma_rebellion"*
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - Set country flag *"sth_event_country"*
- **Target "house of tkuvma rebellion":**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:KlingonSpecies
    - Name: Voq
    - +4 Skill
    - **Effect:**
      - Remember this as target *"voq_leader"*
  - **Create a new fleet:**
    - Name: House Of T'Kuvma Fleet
    - **Effect:**
      - Transfer ownership to: Target "klingon empire"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Great House Battlecruiser
        - Graphical Culture: Klingon Houses
        - **Effect:**
          - Set ship flag *"voq_flagship"*
          - Remember this as target *"voq_flagship"*
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey II
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Bird-of-Prey II
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Great House Raptor
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Great House Raptor
        - Graphical Culture: Klingon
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
      - Set Location: Event Target:Light Of Kahless
      - Set Fleet Stance: Aggressive
- **The newly created fleet:**
  - Transfer ownership to: Target "house of tkuvma rebellion"
  - Assign leader: Target "voq leader"
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tkuvmaLeader"* is set
  - Transfer ownership to: Target "house of tkuvma rebellion"
  - Remember this globally as target *"house_of_tkuvma_tkuvmaLeader"*
  - Set leader flag *"house_of_tkuvma_tkuvmaLeader"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"ship_of_dead_fleet"* is set
  - Transfer ownership to: Target "house of tkuvma rebellion"
  - Set Location: Event Target:Light Of Kahless
  - Assign leader: Target "house of tkuvma tkuvmaLeader"

## Options (1)

1. Crush him.

## Option 1 of 1: Crush him.

Button text key: `STH_galactic_war.104.a`

## Triggered By (1)

Events that fire this event:

- [The House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.103.md) (`STH_galactic_war.103`) - via option 4 "Kill the heretic."

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md)
- depth 5: [The House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.103.md) (`STH_galactic_war.103`)
- depth 6: [T'Kuvma Rebels](https://www.stnewhorizons.org/ai/events/STH_galactic_war.104.md) (`STH_galactic_war.104`) <- **this event**

## Flags set by this event

`house_of_tkuvma_tkuvmaLeader`, `sth_event_country`, `tkuvma_rebellion`, `tkuvma_rebellion_country`, `voq_flagship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
