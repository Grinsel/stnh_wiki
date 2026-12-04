# Cardassian Forces defeated

- **Type:** Event
- **ID:** `STH_occupation_situation.112`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.112](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassian Forces defeated (text key `STH_occupation_situation.112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Today is a humiliating day to be a Cardassian, the civilian government has signed the withdrawal agreement forcing us to leave the planet and its precious resources behind. This is a humiliating blow for the Union and one that we must see avenged. The Bajorans have not seen the last of us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"world_occupier"*
- Remove country flag *"bajoran_overlords"*
- Remove modifier **"Occupying another world"**
- Apply opinion modifier *"opinion_broke_away_from"* towards Target "bajoran republic"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Small Fixed Influence Cost: **yes**
- Set country flag *"cardassian_bajoran_occupation_finished"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remove modifier **"Occupation"**
  - Apply modifier **"Liberation Fever"** for 1000 days

### Flags set

`cardassian_bajoran_occupation_finished`

## Triggered By (1)

Events that fire this event:

- [The Occupation of Bajor is over](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.101.md) (`STH_occupation_situation.101`) - via option 1 "Understood."

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [The Occupation of Bajor is over](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.101.md) (`STH_occupation_situation.101`)
- depth 5: [Cardassian Forces defeated](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.112.md) (`STH_occupation_situation.112`) <- **this event**

## Flags set by this event

`cardassian_bajoran_occupation_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
