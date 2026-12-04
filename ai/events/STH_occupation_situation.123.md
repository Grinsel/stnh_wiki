# Ship Sabotaged

- **Type:** Event
- **ID:** `STH_occupation_situation.123`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.123](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Ship Sabotaged (text key `STH_occupation_situation.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeathFederation` ([image](https://www.stnewhorizons.org/pictures/leaderDeathFederation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

A high ranking member of the civilian council has gone missing whilst travelling back from the Bajoran system, she was inspected the Ore processing facilities on the Nor-Class station orbiting Bajor and has not reported back to their superior officer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Owned Pop Group:**
  - **Where:**
    - Is Species: Humanoid
  - Kill Single Pop: **yes**

## Options (2)

1. Understood.
2. Ignore the attack.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"bajoran_punishment_2"*
- Small Fixed Influence Cost: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - +5 Add Planet Devastation

### Flags set

`bajoran_punishment_2`

## Option 2 of 2: Ignore the attack.

Button text key: `STH_occupation_situation.124.b`

### Effects

- Set country flag *"bajoran_ignore_2"*

### Flags set

`bajoran_ignore_2`

## Triggered By (3)

Events that fire this event:

- [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) - via its own effects (not a specific option)
- [`STH_occupation_situation.88`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.88.md) - via its own effects (not a specific option)
- [`STH_occupation_situation.120`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.120.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)
- depth 4: [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.123.md) (`STH_occupation_situation.123`) <- **this event**

## Flags set by this event

`bajoran_ignore_2`, `bajoran_punishment_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
