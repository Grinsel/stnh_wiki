# Hostile ships detected and not responding to hails

- **Type:** Event
- **ID:** `STH_control.11`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.11](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Hostile ships detected and not responding to hails (text key `STH_control.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_sabotaged_ship` ([image](https://www.stnewhorizons.org/pictures/sabotaged_ship.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Several vessels that were working at one of our secure facilities have gone rogue and stopped responding, they have raised shields and powered weapons.

Reports suggest they were trialling a new threat detection algorithm and have a number of experimental weapons on board. Strangely our intel suggests that there are no life signs on board.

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
      - +900 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - Set fleet flag *"AI_attack_fleet"*
      - Remember this as target *"AI_attack_fleet"*
      - **Create a new ship:**
        - Name: NCIA-93
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Create a new ship:**
        - Name: NCIA-94
        - Design: Modi'in Class
        - Graphical Culture: In Federation
      - **Set Location:**
        - **Target:** event_target:ai_starbase_destroyed
        - +100 Distance
        - +100 Angle
  - **Set Relation Flag:**
    - Who: Root.Owner
    - Flag: Ai Crisis Enemy

## Options (1)

1. Send a team and start the investigation.

## Option 1 of 1: Send a team and start the investigation.

Button text key: `STH_control.11.a`

### Effects

- **Enable special project:**
  - Name: Investigate strange computer readings
  - Owner: Root
  - Location: Root.Capital Scope
- Set country flag *"ai_fear"* (360 days)

### Flags set

`ai_fear`

## Triggered By (1)

Events that fire this event:

- [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md)
- depth 1: [Starbase destroyed!](https://www.stnewhorizons.org/ai/events/STH_control.10.md) (`STH_control.10`)
- depth 1: [Hostile ships detected and not responding to hails](https://www.stnewhorizons.org/ai/events/STH_control.11.md) (`STH_control.11`) <- **this event**
- depth 1: [Explosion detected!](https://www.stnewhorizons.org/ai/events/STH_control.13.md) (`STH_control.13`)

## Flags set by this event

`AI_attack_fleet`, `ai_crisis_target_country`, `ai_crisis_under_attack`, `ai_fear`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
