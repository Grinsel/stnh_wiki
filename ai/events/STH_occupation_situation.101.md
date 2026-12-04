# The Occupation of Bajor is over

- **Type:** Event
- **ID:** `STH_occupation_situation.101`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.101](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** The Occupation of Bajor is over (text key `STH_occupation_situation.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Praise the Prophets! After declaring war many felt that the power of Cardassia would be too much for our meager forces to defend against, but the spirit of the Bajoran people will not be defeated and our long oppression is finally over. The retreating Cardassian forces implemented a scorched earth policy and it will take some years to recover, but our future is back in our own hands.

## Trigger Conditions

The event can only fire if:

- **The root scope:**
  - Country flag *"bajoran_republic"* is set
- **The source:**
  - Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sth Bajoran Occupation Release Cleanup: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"occupied_country"* is set
  - Remove country flag *"occupied_country"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remove modifier **"Occupation"**
  - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
  - Remove modifier **"Bajoran Resistance Cells"**
  - Apply modifier **"Liberation Fever"** for 1000 days
  - +35 Add Planet Devastation
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remove country flag *"bajoran_overlords"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **For every country:**
  - **Where:**
    - Has communications with Target "cardassian union"
    - **None of these:**
      - Is the same as Target "bajoran republic"
      - Country flag *"cardassian_union"* is set
  - Trigger event [STH_occupation_situation.103](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.103.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_occupation_situation.112](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.112.md) after 1 days

### Triggers events

- [The Occupation of Bajor is over](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.103.md) (`STH_occupation_situation.103`)
- [Cardassian Forces defeated](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.112.md) (`STH_occupation_situation.112`)

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The Occupation of Bajor is over](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.103.md) (`STH_occupation_situation.103`) - from option 1
- [Cardassian Forces defeated](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.112.md) (`STH_occupation_situation.112`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [The Occupation of Bajor is over](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.101.md) (`STH_occupation_situation.101`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
