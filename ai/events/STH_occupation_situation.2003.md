# STH_occupation_situation.2003

- **Type:** Event
- **ID:** `STH_occupation_situation.2003`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.2003](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.2003)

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

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **Create a new country:**
    - Name: Bajoran Occupational Government
    - Type: Fail text
    - Ignore Initial Colony Error: **yes**
    - **Civics:**
      - Civic: Words of the Prophets
      - Civic: D'jarra Caste System
    - Authority: Oligarchic
    - Name List: Bajoran
    - **Ethos:**
      - Ethic: Xenophile
      - Ethic: Fanatic Spiritualist
    - Origin: Spiritual Origins
    - Species: Event Target:BajoranSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Bajor.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - customcolor1758
        - customcolor1758
        - null
        - null
    - Ship Prefix: BV
    - **Effect:**
      - Set Graphical Culture: Bajoran 01
      - Set country flag *"bajoran_republic"*
      - Set country flag *"custom_start_screen"*
      - Set country flag *"generic_ent"*
      - Set country flag *"alpha_beta_empire"*
      - Set country flag *"init_spawned"*
      - Set country flag *"event_spawned"*
      - Set country flag *"sth_medium_galaxy"*
      - Set country flag *"botf_minor"*
      - Remember this globally as target *"bajoran_republic"*
  - Transfer ownership to: Target "bajoran republic"
  - +35 Add Planet Devastation
  - Add deposit: **City Ruins**
  - **The star system:**
    - **Starbase:**
      - Transfer ownership to: Target "bajoran republic"
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Set Subject Of:**
    - Preset: Cardassian Annexation
    - Who: Event Target:Cardassian Union
  - Trigger event [STH_occupation_situation.13](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.13.md) after 5 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"cardassian_bajoran_occ_war"* (30 days)

## Triggered By (1)

Events that fire this event:

- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`) - via option 1 "Order the Occupation of Bajor."

## Triggers (1)

Events this event fires:

- [Cardassian Occupation Begins](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.13.md) (`STH_occupation_situation.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`)
- depth 3: [`STH_occupation_situation.2003`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.2003.md) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `bajoran_republic`, `botf_minor`, `cardassian_bajoran_occ_war`, `custom_start_screen`, `event_spawned`, `generic_ent`, `init_spawned`, `sth_medium_galaxy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
