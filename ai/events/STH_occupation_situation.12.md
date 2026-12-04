# The Occupation

- **Type:** Event
- **ID:** `STH_occupation_situation.12`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.12](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** The Occupation (text key `STH_occupation_situation.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Our acquisition of the Bajoran world has opened up new possibilities and new opportunities for us, but I put it to you that we cannot achieve these goals unless we fully occupy the planet with a fully armed military presence.

This occupation will help ensure that the Bajorans continue to serve the needs of our people, and of course our troops will play their part in aiding our Bajoran friends.

## Trigger Conditions

The event can only fire if:

- Cardassian Bajoran Occupation Available: **yes**
- Bajoran Occupation Can Start Situation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"bajor_target"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Cardassian Prefect**
  - Remember this as target *"bajoran_occupation_prefect"*

## Options (2)

1. Order the Occupation of Bajor.
2. Reject the Plan.

## Option 1 of 2: Order the Occupation of Bajor.

Button text key: `STH_occupation_situation.12.a`

### Effects

- **If the following is true:**
  - **Not:** Target "bajoran republic" exists
- **Then do:**
  - Trigger event [STH_occupation_situation.2003](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.2003.md) after 2 days
- **Otherwise:**
  - Trigger event [STH_occupation_situation.13](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.13.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`

### Triggers events

- [Cardassian Occupation Begins](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.13.md) (`STH_occupation_situation.13`)
- [`STH_occupation_situation.2003`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.2003.md)

## Option 2 of 2: Reject the Plan.

Button text key: `STH_occupation_situation.12.b`

## Triggered By (1)

Events that fire this event:

- [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`) - via option 1 "Appoint \[prefect_candidate_01.GetName\].", option 2 "Appoint \[prefect_candidate_02.GetName\].", option 3 "Appoint \[prefect_candidate_03.GetName\].", option 4 "Appoint \[prefect_candidate_04.GetName\]."

## Triggers (2)

Events this event fires:

- [Cardassian Occupation Begins](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.13.md) (`STH_occupation_situation.13`) - from option 1
- [`STH_occupation_situation.2003`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.2003.md) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
