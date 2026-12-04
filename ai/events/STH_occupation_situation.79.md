# A further oppertunity

- **Type:** Event
- **ID:** `STH_occupation_situation.79`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.79](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.79)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** A further oppertunity (text key `STH_occupation_situation.79.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Our resistance team has picked up an additional opportunity, upon reaching the subspace station, the team located an outbound transport to an orbital communications station, with enough explosives to reduce the station to debris the team took the chance to set a trap for the inbound Cardassian team.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - IsBajoranReligiousLeader: **no**
    - Has trait **Resistance Fighter**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"shakaaredon"* is set
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"kiranerys"* is set
    - **Modifier:**
      - `factor = 10`
      - Has trait **Resistance Fighter**
  - Remember this as target *"resistance_leader"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_occupation_situation.79.a`

### Effects

- **Target "resistance leader":**
  - +160 Add Experience
- Sth Bajoran Occupation Set Resistance: **yes**
- Sth Bajoran Occupation Add Progress 1: **yes**
- **The capital planet:**
  - Apply modifier **"Jammed Subspace Communications"** for -1 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.80](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) after 5 days

### Triggers events

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`)

## Triggers (1)

Events this event fires:

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`) - from option 1

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`)
- depth 4: [A further oppertunity](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.79.md) (`STH_occupation_situation.79`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
