# Fleet Maneuvers

- **Type:** Event
- **ID:** `diplomatic.1000`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1000](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Fleet Maneuvers (text key `diplomatic.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:exercise_system`
- **Picture:** `sth_GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

Commander \[exercise_admiral.GetName\] has drawn up plans for a major fleet exercise that will involve a substantial portion of our navy. The location \[exercise_admiral.GetSheHe\] \[exercise_admiral.GetHasHave\] chosen for these maneuvers is the \[exercise_system.GetName\] system, which is close to the border of the \[exercise_neighbor.GetName\].

The \[exercise_neighbor.GetSpeciesNamePlural\] may see this as a major provocation, but if we cancel the exercise our military will consider it a sign of weakness. After all, \[exercise_system.GetName\] lies within our space - the \[exercise_neighbor.GetName\] has no right to tell us what we can or cannot do in our own backyard.

## Trigger Conditions

The event can only fire if:

- Years passed: at least 190
- Country type is **Fail text**
- Is at peace
- Is independent
- Fleet power: more than 8000
- **None of these:**
  - Country flag *"fleet_exercise"* is set
  - Has **Gestalt Consciousness** ethic
- **For any owned leader where:**
  - Is Stnh Commander: **yes**
- **For any system within borders where:**
  - **Any Country Neighbor To System:**
    - Has communications with The root scope
    - Country type is **Fail text**
    - Is independent
    - **None of these:**
      - Country flag *"exercise_neighbor"* is set
      - Is at war with The root scope
      - Is the same as The root scope
      - Is the same species as The root scope
      - **The root scope:**
        - Is Protective To: Prev
      - **The root scope:**
        - Is Friendly To: Prev
      - **The root scope:**
        - Is Loyal To: Prev
  - **Any System Planet:**
    - **Not:** Is the capital world

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fleet_exercise"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - Remember this as target *"exercise_admiral"*
- **Random System Within Border:**
  - **Where:**
    - **All of:**
      - **Any Country Neighbor To System:**
        - Has communications with The root scope
        - Country type is **Fail text**
        - Is independent
        - **None of these:**
          - Country flag *"exercise_neighbor"* is set
          - Is at war with The root scope
          - Is the same as The root scope
          - Is the same species as The root scope
          - **The root scope:**
            - Is Protective To: Prev
          - **The root scope:**
            - Is Friendly To: Prev
          - **The root scope:**
            - Is Loyal To: Prev
      - **Any System Planet:**
        - **Not:** Is the capital world
  - Remember this as target *"exercise_system"*
  - **Random Country Neighbor To System:**
    - **Where:**
      - Has communications with The root scope
      - Country type is **Fail text**
      - Is independent
      - **None of these:**
        - Country flag *"exercise_neighbor"* is set
        - Is at war with The root scope
        - Is the same as The root scope
        - Is the same species as The root scope
        - **The root scope:**
          - Is Protective To: Prev
        - **The root scope:**
          - Is Friendly To: Prev
        - **The root scope:**
          - Is Loyal To: Prev
    - Set country flag *"exercise_neighbor"* (1800 days)
    - Remember this as target *"exercise_neighbor"*

## Options (2)

1. Carry out the maneuvers as planned.
2. Cancel the exercise.

## Option 1 of 2: Carry out the maneuvers as planned.

Button text key: `diplomatic.1000.a`

### Effects

- **Target "exercise system":**
  - **Random System Planet:**
    - **Where:**
      - Is Star: **no**
    - Remember this as target *"exercise_location"*
    - **If the following is true:**
      - **The root scope:**
        - **Any Controlled Fleet:**
          - Fleet power: more than 1599
          - Fleet power: fewer than 4000
    - **Then do:**
      - **Enable special project:**
        - Name: Conduct Fleet Maneuvers
        - Location: This
        - Owner: Root
      - Stop processing
    - **If the following is true:**
      - **The root scope:**
        - **Any Controlled Fleet:**
          - Fleet power: more than 3999
          - Fleet power: fewer than 10000
    - **Then do:**
      - **Enable special project:**
        - Name: Conduct Fleet Maneuvers
        - Location: This
        - Owner: Root
      - Stop processing
    - **If the following is true:**
      - **The root scope:**
        - **Any Controlled Fleet:**
          - Fleet power: more than 9999
    - **Then do:**
      - **Enable special project:**
        - Name: Conduct Fleet Maneuvers
        - Location: This
        - Owner: Root
      - Stop processing

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if
  - Relative power: \[{"who":"event_target:exercise_neighbor"},{"category":"fleet"},{"value":"overwhelming"}\]
- **More likely (x10)** if
  - Is Domineering To: Event Target:Exercise Neighbor OR Is Unfriendly To: Event Target:Exercise Neighbor OR Is Patronizing To: Event Target:Exercise Neighbor OR Is Dismissive To: Event Target:Exercise Neighbor OR Is hostile to Target "exercise neighbor"
- **More likely (x10)** if Is Rival: Event Target:Exercise Neighbor
- **More likely (x10)** if Has **Fanatic Militarist** ethic
- **More likely (x5)** if
  - Relative power: \[{"who":"event_target:exercise_neighbor"},{"category":"fleet"},{"value":"superior"}\]
- **More likely (x5)** if Has **Militarist** ethic

## Option 2 of 2: Cancel the exercise.

Button text key: `diplomatic.1000.b`

### Effects

- Apply modifier **"Canceled Fleet Maneuvers"** for 1800 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if
  - Relative power: \[{"who":"event_target:exercise_neighbor"},{"category":"fleet"},{"value":"pathetic"}\]
- **More likely (x10)** if Has **Fanatic Pacifist** ethic
- **More likely (x5)** if
  - Relative power: \[{"who":"event_target:exercise_neighbor"},{"category":"fleet"},{"value":"inferior"}\]
- **More likely (x5)** if Has **Pacifist** ethic

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 7 "Fleet Maneuvers."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Fleet Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1000.md) (`diplomatic.1000`) <- **this event**

## Flags set by this event

`exercise_neighbor`, `fleet_exercise`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
