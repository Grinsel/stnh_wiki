# Leadership Challenge

- **Type:** Event
- **ID:** `STH_tng.54`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.54](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** Leadership Challenge (text key `STH_tng.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

I am Ditagh and I am here to challenge the leadership of the Empire, for too long have we been ruled by those who fear war, who are too weak to challenge other empires, we are Klingon warriors and this cannot be allowed to continue!

## Trigger Conditions

The event can only fire if:

- **All of:**
  - Has Tng Era Lore Scenario: **yes**
  - Years passed: at least 11

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"ditaghLeader"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KlingonSpecies
    - Name: Ditagh
    - Gender: Male
    - +33 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Army Veteran
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kmpecLeader"*
      - Kdf Hero Recruit Message: **yes**
      - Remember this globally as target *"ditaghLeader"*
  - Set country flag *"ditagh_spawned"*
  - *Log: "Ditagh Spawned"*

## Options (1)

1. The leadership is challenged.

## Option 1 of 1: The leadership is challenged.

Button text key: `STH_tng.54.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - **Kill leader:**
    - Show Notification: **yes**
- Assign leader: Target "ditaghLeader"

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_tng.54.md) (`STH_tng.54`) <- **this event**

## Flags set by this event

`ditagh_spawned`, `kmpecLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
