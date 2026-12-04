# Cardassia Denies us Liberation

- **Type:** Event
- **ID:** `STH_occupation_situation.107`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.107](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassia Denies us Liberation (text key `STH_occupation_situation.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassian_ship` ([image](https://www.stnewhorizons.org/pictures/cardassian.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The Cardassians have rejected our demand on them to leave, this leaves us with no choice. If we are to be free then it must be war.

## Trigger Conditions

The event can only fire if:

- Bajoran Under Cardassian Occupation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - Name: Higa Metar Resistance Cell
  - **Effect:**
    - Transfer ownership to: Target "bajoran republic"
    - Set Location: Root.Capital Scope
- **The newly created fleet:**
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Ancient Cruiser
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Ancient Cruiser
    - Graphical Culture: Bajoran 01
- **Create a new fleet:**
  - Name: Shakaar Resistance Cell
  - **Effect:**
    - Transfer ownership to: Target "bajoran republic"
    - Set Location: Root.Capital Scope
- **The newly created fleet:**
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Ancient Cruiser
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Ancient Cruiser
    - Graphical Culture: Bajoran 01
- **Create a new fleet:**
  - Name: Ornathia Resistance Cell
  - **Effect:**
    - Transfer ownership to: Target "bajoran republic"
    - Set Location: Root.Capital Scope
- **The newly created fleet:**
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Ancient Cruiser
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Ancient Cruiser
    - Graphical Culture: Bajoran 01

## Options (1)

1. Then it is war.

## Option 1 of 1: Then it is war.

Button text key: `STH_occupation_situation.107.a`

### Effects

- Trigger event [STH_occupation_situation.111](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md) after 1800 days
- **Set Subject Of:**
  - Who: None
- Remove country flag *"bajoran_republic_resistance_movement"*
- **Declare War:**
  - **Target:** event_target:cardassian_union
  - Attacker War Goal: Wg End Occupation
- Sth Bajoran Occupation Abort: **yes**
- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "cardassian union"
      - Is the same as The root scope
    - Has communications with The root scope
  - Trigger event [STH_occupation_situation.113](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.113.md) after 6 days

### Triggers events

- [`STH_occupation_situation.111`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md)
- [Bajor Breaks from Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.113.md) (`STH_occupation_situation.113`)

## Triggered By (1)

Events that fire this event:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`) - via option 3 "Bajor belongs to us."

## Triggers (2)

Events this event fires:

- [`STH_occupation_situation.111`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md) - from option 1
- [Bajor Breaks from Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.113.md) (`STH_occupation_situation.113`) - from option 1

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [Cardassia Denies us Liberation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) (`STH_occupation_situation.107`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
