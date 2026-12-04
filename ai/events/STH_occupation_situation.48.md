# Liberation of Gallitep

- **Type:** Event
- **ID:** `STH_occupation_situation.48`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.48](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.48)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Liberation of Gallitep (text key `STH_occupation_situation.48.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

My fellow members of the \[resistance_cell.GetName\], we cannot stand and allow the atrocities at Gallitep to remain unchallenged, the time has come to make a stand, to fight back against the Cardassians. I propose that we liberate Gallitep and burn the camp to the ground as a symbol that Bajor will no longer be oppressed.

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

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

1. Liberate Gallitep.

## Option 1 of 1: Liberate Gallitep.

Button text key: `STH_occupation_situation.48.a`

### Effects

- **Target "resistance leader":**
  - +200 Add Experience
  - **If the following is true:**
    - **Not:** Has trait **Resistance Fighter**
  - **Then do:**
    - Gain trait: **Resistance Fighter**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_occupation_situation.49](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.49.md) after 2 days
    - **20:**
      - Trigger event [STH_occupation_situation.50](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.50.md) after 2 days

### Triggers events

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.49.md) (`STH_occupation_situation.49`)
- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.50.md) (`STH_occupation_situation.50`)

## Triggered By (1)

Events that fire this event:

- [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.49.md) (`STH_occupation_situation.49`) - from option 1
- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.50.md) (`STH_occupation_situation.50`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
