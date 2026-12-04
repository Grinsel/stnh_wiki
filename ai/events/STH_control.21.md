# Rogue ships detected

- **Type:** Event
- **ID:** `STH_control.21`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.21](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Rogue ships detected (text key `STH_control.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battleAI` ([image](https://www.stnewhorizons.org/pictures/battleAI.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Our science teams report that we failed to complete our investigations. Shortly after this report we lost communications with the team and our long range scans show a number of unresponsive vessels inside the system. They appear to have their weapons and shields active.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"ai_crisis_target_planet"*
- **The owner:**
  - Set country flag *"ai_crisis_target_country"*
  - Remember this globally as target *"ai_crisis_target_country"*
  - Set country flag *"ai_crisis_under_attack"*
- **Create a new country:**
  - Name: Rogue AI
  - Type: Ai Empire
  - Auto Delete: **no**
  - **Ethos:**
    - Ethic: Cybernetic Consensus
  - Flag:
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Set country flag *"ai_crisis_target_country"*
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
        - Name: NCIA-93
        - Design: Modi'in Class
        - Graphical Culture: In Federation
        - Prefix: **no**
      - **Create a new ship:**
        - Name: NCIA-93
        - Design: Modi'in Class
        - Graphical Culture: In Federation
        - Prefix: **no**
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
      - **Set Location:**
        - **Target:** event_target:ai_crisis_research_target_1
        - +100 Distance
        - +100 Angle
  - **Set Relation Flag:**
    - Who: Root.Owner
    - Flag: Ai Crisis Enemy

## Options (1)

1. Battle stations.

## Option 1 of 1: Battle stations.

Button text key: `STH_control.21.a`

## Flags set by this event

`AI_attack_fleet`, `ai_crisis_target_country`, `ai_crisis_under_attack`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
