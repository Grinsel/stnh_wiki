# Transport Vanishes

- **Type:** Event
- **ID:** `STH_occupation_situation.124`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.124](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Transport Vanishes (text key `STH_occupation_situation.124.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeathFederation` ([image](https://www.stnewhorizons.org/pictures/leaderDeathFederation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

One of our transports carrying valuable cargo has disappeared whilst travelling through the badlands. We have now lost the transport and the crucial cargo being carried to Cardassia from Bajor. We suspect this is the work of the Bajoran Resistance.

## Options (2)

1. Destroy a Bajoran settlement.
2. Ignore the attack.

## Option 1 of 2: Destroy a Bajoran settlement.

Button text key: `STH_occupation_situation.124.a`

### Effects

- Set country flag *"bajoran_punishment_3"*
- **Randomly choose one of:**
  - **33:**
    - Gain Food -200
  - **33:**
    - Gain Alloys -200
  - **33:**
    - Medium Fixed Minerals Cost: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - +3 Add Planet Devastation

### Flags set

`bajoran_punishment_3`

## Option 2 of 2: Ignore the attack.

Button text key: `STH_occupation_situation.124.b`

### Effects

- Set country flag *"bajoran_ignore_3"*

### Flags set

`bajoran_ignore_3`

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
- depth 4: [Transport Vanishes](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.124.md) (`STH_occupation_situation.124`) <- **this event**

## Flags set by this event

`bajoran_ignore_3`, `bajoran_punishment_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
