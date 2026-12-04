# STH_klingon_mechanics.162

- **Type:** Event
- **ID:** `STH_klingon_mechanics.162`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.162](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.162)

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

- Has valid civic: **Great Houses** OR Has valid civic: **Great House**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has valid civic: **Great Houses**
- **Then do:**
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
    - Apply opinion modifier *"opinion_house_failed_war"* towards Target "klingon empire"
- **Otherwise, if:**
  - Has valid civic: **Great House**
  - The overlord exists
- **Then do:**
  - **The overlord:**
    - **Every Pop Faction:**
      - **Where:**
        - **The root scope:**
          - Country flag *"houseCountry:@prev"* is set
      - **Set Timed Pop Faction Flag:**
        - Flag: House Defeated
        - `days = 720`

## Triggered By (1)

Events that fire this event:

- [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- depth 5: [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md)
- depth 6: [`STH_klingon_mechanics.162`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.162.md) <- **this event**

## Flags set by this event

`house_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
