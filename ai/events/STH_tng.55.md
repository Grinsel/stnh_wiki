# Leadership Challenge

- **Type:** Event
- **ID:** `STH_tng.55`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.55](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** Leadership Challenge (text key `STH_tng.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

\[Root.GetRulerName\], you lead the Empire without honor and your refusal to help our allies in their battle with the Romulans is an act of cowardice, I challenge you for leadership of the Empire.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Lore Scenario: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kmpecLeader"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KlingonSpecies
    - Name: K'Mpec
    - Gender: Male
    - +42 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Army Veteran
      - Trait: House of K'mpec
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kmpecLeader"*
      - Kdf Hero Recruit Message: **yes**
      - Set leader flag *"leader_klingon_house_kmpec"*
      - Set leader flag *"leader_klingon_house_selected"*
      - Remember this globally as target *"kmpecLeader"*
      - Change Leader Portrait: CharKmpec
  - Set country flag *"kmpecLeader_spawned"*

## Options (1)

1. The leadership is challenged.

## Option 1 of 1: The leadership is challenged.

Button text key: `STH_tng.55.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - **Kill leader:**
    - Show Notification: **yes**
- Assign leader: Target "kmpecLeader"

## Triggered By (2)

Events that fire this event:

- [`STH_hero_leader_tng.40`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.40.md) - via its own effects (not a specific option)
- [`STH_hero_leader_tng_mu.40`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.40.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Mysterious Signal Detected](https://www.stnewhorizons.org/ai/events/STH_cause_effect.102.md) (`STH_cause_effect.102`)
- depth 3: [`STH_hero_leader_tng.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.10.md)
- depth 4: [`STH_hero_leader_tng.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.1.md)
- depth 5: [`STH_hero_leader_tng.40`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.40.md)
- depth 6: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_tng.55.md) (`STH_tng.55`) <- **this event**

## Flags set by this event

`kmpecLeader`, `kmpecLeader_spawned`, `leader_klingon_house_kmpec`, `leader_klingon_house_selected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
