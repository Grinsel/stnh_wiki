# Bajor belongs to us

- **Type:** Event
- **ID:** `STH_occupation_situation.7`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.7](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajor belongs to us (text key `STH_occupation_situation.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The Bajorans never stood a chance against our fleets and we have crushed them, our troops now walk on across their open fields and our generals lay claim to their property. However they have one last untapped resource which we should put to use, their people are excellent workers and will serve our us well in the labor camps and in the new ore processing centre built in orbit. We shall treat them well and they shall be grateful for all the benefits we will provide them.

## Trigger Conditions

The event can only fire if:

- **The root scope:**
  - Country flag *"cardassian_union"* is set
  - Cardassian Bajoran Occupation Available: **yes**
  - **Not:** Country flag *"cardassian_bajoran_occupation_initialized"* is set
- **The source:**
  - Country flag *"bajoran_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The root scope:**
  - Set country flag *"cardassian_bajoran_occupation_initialized"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remember this as target *"cardassian_union"*
- **The source:**
  - Remember this globally as target *"bajoran_republic"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"bajoran_homeworld"* is set
  - **If the following is true:**
    - starbase exists
  - **Then do:**
    - **Starbase:**
      - **The fleet:**
        - Rename to **"Terok Nor"**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **If the following is true:**
    - Target "bajoran republic" exists
    - **Not:** Is owned by Target "bajoran republic"
  - **Then do:**
    - Transfer ownership to: Target "bajoran republic"
  - Apply modifier **"Occupation"** for 10957 days
  - **The owner:**
    - Set country flag *"occupied_country"*
  - **The star system:**
    - **If the following is true:**
      - Target "bajoran republic" exists
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "bajoran republic"
    - **Every Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - Ship class is **Starbase**
      - Remember this as target *"starbase_ds9"*
  - **The owner:**
    - **Every Owned Ship:**
      - **Where:**
        - The fleet exists
        - **The fleet:**
          - Is the same as Target "starbase ds9"
      - Rename to **"Terok Nor"**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - Apply modifier **"Harvesting a world's resources"**
  - Remove modifier **"Starvation"**

## Options (1)

1. Construct Terok Nor.

## Option 1 of 1: Construct Terok Nor.

Button text key: `STH_occupation_situation.7.a`

### Effects

- Apply modifier **"Occupying another world"** for 5000 days
- **The root scope:**
  - Set country flag *"cardassian_war_occupation_block"*
- ***Behind the scenes:***
  - Trigger event [STH_occupation_situation.11](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) after 30 days
- **For every country:**
  - **Where:**
    - Has communications with Target "cardassian union"
    - **None of these:**
      - Is the same as Target "cardassian union"
      - Is the same as Target "bajoran republic"
  - Trigger event [STH_occupation_situation.9](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.9.md) after 1 days

### Triggers events

- [Cardassia annexes Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.9.md) (`STH_occupation_situation.9`)
- [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)

### Flags set

`cardassian_war_occupation_block`

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Cardassia annexes Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.9.md) (`STH_occupation_situation.9`) - from option 1
- [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`) <- **this event**

## Flags set by this event

`cardassian_bajoran_occupation_initialized`, `cardassian_war_occupation_block`, `occupied_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
