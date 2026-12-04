# Reports of attacks

- **Type:** Event
- **ID:** `STH_control.100`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.100](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Reports of attacks (text key `STH_control.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Worrying reports across one of our settlements, our automated defences systems have stopped following orders and have turned on us. 'Control' seems to have gained control over our defences and is directing them at us.

No communications have been received, but casualty reports are already coming in. We must raise our defences and repel this takeover.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ai_control_fleet_attack"*
- **Create a new species:**
  - Name: Rogue AI
  - Class: Humanoid
  - **Traits:**
    - Trait: Strong
    - Trait: Resilient
    - Trait: Intelligent
    - Trait: Cybernetic
- **Create a new country:**
  - Name: Rogue AI
  - Type: Ai Empire
  - Auto Delete: **no**
  - **Ethos:**
    - Ethic: Cybernetic Consensus
  - Flag:
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Set country flag *"control_ai_country"*
  - Remember this as target *"ai_control_invasion"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
    - Name: Rogue AI
    - **Effect:**
      - +100 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - Set fleet flag *"AI_attack_fleet"*
      - Remember this as target *"AI_attack_fleet"*
      - **Create a new ship:**
        - Name: NCIA-94
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-95
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-96
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-97
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-98
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-99
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-100
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-101
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-102
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Set Location:**
        - **Target:** event_target:ai_crisis_research_target_1
        - +100 Distance
        - +100 Angle
      - **The owner:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:HumanSpecies
          - Name: Converted Scientist
          - +4 Skill
          - **Traits:**
            - Trait: Logician
            - Trait: AI Imposter
            - Trait: Engineer
      - Assign leader: last_created_leader
      - Trigger event [STH_control.152](https://www.stnewhorizons.org/ai/events/STH_control.152.md)
  - **Set Relation Flag:**
    - Who: Root.Owner
    - Flag: Ai Crisis Enemy

## Options (1)

1. Battle stations.

## Option 1 of 1: Battle stations.

Button text key: `STH_control.151.a`

## Triggered By (1)

Events that fire this event:

- [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`) - via option 1 "This is fantastic."

## Triggers (1)

Events this event fires:

- [`STH_control.152`](https://www.stnewhorizons.org/ai/events/STH_control.152.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`)
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.150.md) (`STH_control.150`)
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`)
- depth 2: [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`)
- depth 2: [Reports of attacks](https://www.stnewhorizons.org/ai/events/STH_control.100.md) (`STH_control.100`) <- **this event**
- depth 3: [`STH_control.152`](https://www.stnewhorizons.org/ai/events/STH_control.152.md)

## Flags set by this event

`AI_attack_fleet`, `ai_control_fleet_attack`, `control_ai_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
