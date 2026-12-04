# \[BajoranReligiousLeader.GetName\] Executed

- **Type:** Event
- **ID:** `STH_occupation_situation.31`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.31](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** \[BajoranReligiousLeader.GetName\] Executed (text key `STH_occupation_situation.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Bajorans! Today Cardassian troops moved in and executed known troublemaker \[BajoranReligiousLeader.GetName\] for crimes against Cardassia and Bajor. Troublemakers will not be tolerated and it will not stand.

I hope this is the last I must speak to you on this subject.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Bajoran Prefect: **yes**
    - Remember this as target *"bajoran_occupation_prefect"*
    - +25 Add Experience
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"occupation_situation_religious_leader"* is set
  - Remember this as target *"BajoranReligiousLeader"*

## Options (1)

1. Vedek Killed.

## Option 1 of 1: Vedek Killed.

Button text key: `STH_occupation_situation.31.a`

### Effects

- **Target "BajoranReligiousLeader":**
  - **Kill leader:**
    - Show Notification: **yes**
- Sth Bajoran Occupation Add Progress 1: **yes**

## Triggered By (1)

Events that fire this event:

- [Bajoran Dissent](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) (`STH_occupation_situation.28`) - via option 3 "Have the leader arrested."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Religious Leader Speaks Out](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) (`STH_occupation_situation.27`)
- depth 2: [Bajoran Dissent](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) (`STH_occupation_situation.28`)
- depth 3: [\[BajoranReligiousLeader.GetName\] Executed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.31.md) (`STH_occupation_situation.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
