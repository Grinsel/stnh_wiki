# STH_klingon_mechanics.161

- **Type:** Event
- **ID:** `STH_klingon_mechanics.161`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.161](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.161)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
  - Apply opinion modifier *"opinion_victory_for_the_empire"* towards Target "klingon empire"
  - Remember this as target *"greatHouseTemp"*
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as Target "greatHouseTemp"
    - +50 Add Loyalty
- **Every Subject:**
  - **Where:**
    - Is Disloyal Great House Country: **yes**
  - Apply opinion modifier *"opinion_victory_for_the_empire"* towards Target "klingon empire"
  - Remember this as target *"greatHouseTempDisLoyal"*
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
      - **Target:**
        - Is the same as Target "greatHouseTempDisLoyal"
    - +25 Add Loyalty

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_mechanics.161`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.161.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
