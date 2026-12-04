# Ship Sabotaged

- **Type:** Event
- **ID:** `STH_occupation_situation.121`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.121](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Ship Sabotaged (text key `STH_occupation_situation.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

One of our ships has suffered an unexpected malfunction resulting in a reactor breach that destroyed the ship. Whilst we have no evidence to prove it senior members of the Obsidian Order believe that it was no coincidence that the ship had recently received cargo that originated from Bajor.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - **Not:** The leader exists
    - Is Hero Ship: **no**
    - Ship size is **Science Ship**
  - Destroy Ship: THIS

## Options (1)

1. Destroy a Bajoran Village.

## Option 1 of 1: Destroy a Bajoran Village.

Button text key: `STH_occupation_situation.121.a`

### Effects

- Set country flag *"bajoran_punishment_1"*
- Small Fixed Influence Cost: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Species: Humanoid
    - Kill Single Pop: **yes**

### Flags set

`bajoran_punishment_1`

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
- depth 4: [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.121.md) (`STH_occupation_situation.121`) <- **this event**

## Flags set by this event

`bajoran_punishment_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
