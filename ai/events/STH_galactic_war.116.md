# STH_galactic_war.116

- **Type:** Event
- **ID:** `STH_galactic_war.116`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.116](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_galactic_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "klingon empire" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Remember this globally as target *"klingon_empire"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"house_of_tkuvma_rebellion"* is set
  - **Create a new fleet:**
    - Name: House Of T'Kuvma Fleet 2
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
        - Random Existing Design: Great House Raider
        - Graphical Culture: Klingon
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Great House Raider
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
      - Set Location: Event Target:Light Of Kahless Spawn
      - Set Fleet Stance: Aggressive
  - **The newly created fleet:**
    - Transfer ownership to: Target "house of tkuvma rebellion"
    - Rename to **"House Of T'Kuvma"**
    - Set Location: Event Target:Light Of Kahless Spawn
    - +500 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Assign leader: Target "voqLeader"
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
        - Random Existing Design: Bird-of-Prey II
        - Graphical Culture: Klingon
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
        - Random Existing Design: Bird-of-Prey II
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
      - Set Location: Event Target:Light Of Kahless Spawn
      - Set Fleet Stance: Aggressive
  - **The newly created fleet:**
    - Transfer ownership to: Target "house of tkuvma rebellion"
    - Rename to **"Klingon Reinforcements"**
    - Set Location: Event Target:Light Of Kahless Spawn
    - +500 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Assign leader: Target "voqLeader"
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_galactic_war.121](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) after 15 days

## Triggered By (1)

Events that fire this event:

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`) - via option 1 "Battle Stations!"

## Triggers (1)

Events this event fires:

- [Remain Klingon](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) (`STH_galactic_war.121`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)
- depth 5: [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`)
- depth 6: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) (`STH_galactic_war.111`)
- depth 7: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`)
- depth 8: [`STH_galactic_war.116`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.116.md) <- **this event**

## Flags set by this event

`voq_flagship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
