# STH_occupation_situation.111

- **Type:** Event
- **ID:** `STH_occupation_situation.111`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.111](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Rename to **"Bajoran Republic"**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remove modifier **"Occupation"**
  - Apply modifier **"Liberation Fever"** for 1000 days

## Triggered By (2)

Events that fire this event:

- [Cardassia Denies us Liberation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) (`STH_occupation_situation.107`) - via option 1 "Then it is war."
- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [Cardassia Denies us Liberation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) (`STH_occupation_situation.107`)
- depth 3: [`STH_occupation_situation.111`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
