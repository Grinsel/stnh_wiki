# Cardassian Citizens Killed

- **Type:** Event
- **ID:** `STH_occupation_situation.122`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.122](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.122)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassian Citizens Killed (text key `STH_occupation_situation.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeathFederation` ([image](https://www.stnewhorizons.org/pictures/leaderDeathFederation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

One of our leaders \[killed_leader.GetName\] has been found dead whilst on shore leave, it looks like they were murdered by the terrorist group calling themselves the Bajoran Resistance. They are nothing but criminals and will pay for their actions.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Hero: **no**
  - Remember this as target *"killed_leader"*
  - **Kill leader:**
    - Show Notification: **yes**

## Options (2)

1. Kill one of their Vedeks.
2. Ignore the attack.

## Option 1 of 2: Kill one of their Vedeks.

Button text key: `STH_occupation_situation.122.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- Set country flag *"bajoran_punishment_1"*
- **Random Owned Pop Group:**
  - **Where:**
    - Species class is **Humanoid**
  - Kill Single Pop: **yes**

### Flags set

`bajoran_punishment_1`

## Option 2 of 2: Ignore the attack.

Button text key: `STH_occupation_situation.124.b`

### Effects

- Medium Fixed Influence Reward: **yes**
- Set country flag *"bajoran_ignore_1"*

### Flags set

`bajoran_ignore_1`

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
- depth 4: [Cardassian Citizens Killed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.122.md) (`STH_occupation_situation.122`) <- **this event**

## Flags set by this event

`bajoran_ignore_1`, `bajoran_punishment_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
