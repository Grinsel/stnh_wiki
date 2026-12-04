# Bajoran Freedom

- **Type:** Event
- **ID:** `STH_occupation_situation.70`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.70](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajoran Freedom (text key `STH_occupation_situation.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

My fellow Bajorans! It is time that we stood up and rid ourselves of the oppressing force that is the Cardassian Union, for too long they have stolen our lands, our culture, and our lives, I say no more! We must resist, for a free Bajor for every Bajoran!

## Trigger Conditions

The event can only fire if:

- Bajoran Under Cardassian Occupation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - IsBajoranReligiousLeader: **no**
    - **Not:** Leader Class: Scientist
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

1. Demand Freedom.

## Option 1 of 1: Demand Freedom.

Button text key: `STH_occupation_situation.70.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.71](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) after 5 days
  - Sth Bajoran Occupation Abort: **yes**

### Triggers events

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) (`STH_occupation_situation.71`)

## Triggered By (1)

Events that fire this event:

- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.83.md) (`STH_occupation_situation.83`) - via option 1 "Bajor will be free once again."

## Triggers (1)

Events this event fires:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) (`STH_occupation_situation.71`) - from option 1

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`)
- depth 3: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) (`STH_occupation_situation.71`)
- depth 4: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.70.md) (`STH_occupation_situation.70`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
