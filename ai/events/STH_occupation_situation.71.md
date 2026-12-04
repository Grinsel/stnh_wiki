# Bajoran Freedom

- **Type:** Event
- **ID:** `STH_occupation_situation.71`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.71](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajoran Freedom (text key `STH_occupation_situation.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `bajoran_room` ([image](https://www.stnewhorizons.org/pictures/bajoran_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

\[This.GetName\] Occupiers, the people of Bajor demand our freedom and the end to your wrongful occupation of our world, you have misunderstood the nature of the Bajoran people if you believe that we will continue to take this imprisonment of our world lying down!

Free Bajor in the name of the Prophets!

## Trigger Conditions

The event can only fire if:

- Cardassian Bajoran Occupation Active: **yes**

## Options (3)

1. Rejected, you pathetic fools.
2. Rejected, steal an Orb as punishment.
3. Very well, freedom is yours.

## Option 1 of 3: Rejected, you pathetic fools.

Button text key: `STH_occupation_situation.71.a`

### Effects

- **Target "bajoran republic":**
  - Apply opinion modifier *"opinion_denied_to_leave_hegemony"* towards Target "cardassian union"
  - Trigger event [STH_occupation_situation.105](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) after 30 days
- Apply modifier **"Draining a World"** for 3600 days
- ***Behind the scenes:***
  - **Every Relation:**
    - Trigger event [STH_occupation_situation.73](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.73.md) after 7 days

### Triggers events

- [Bajoran Freedom Rejected](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.73.md) (`STH_occupation_situation.73`)
- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`)

## Option 2 of 3: Rejected, steal an Orb as punishment.

Button text key: `STH_occupation_situation.71.b`

### Effects

- ***Behind the scenes:***
  - **Every Relation:**
    - Trigger event [STH_occupation_situation.73](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.73.md) after 7 days
- **Target "bajoran republic":**
  - Apply opinion modifier *"opinion_insult"* towards Target "cardassian union"
  - Trigger event [STH_occupation_situation.105](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) after 30 days
- Apply modifier **"Draining a World"** for 3600 days
- **Randomly choose one of:**
  - **25:**
    - **Target "bajoran republic":**
      - Remove Relic: Orb of Contemplation
    - Add Relic: Orb of Contemplation
  - **25:**
    - **Target "bajoran republic":**
      - Remove Relic: Orb of Memory
    - Add Relic: Orb of Memory
  - **25:**
    - **Target "bajoran republic":**
      - Remove Relic: Orb of Wisdom
    - Add Relic: Orb of Wisdom
  - **25:**
    - **Target "bajoran republic":**
      - Remove Relic: Orb of Prophecy
    - Add Relic: Orb of Prophecy

### Triggers events

- [Bajoran Freedom Rejected](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.73.md) (`STH_occupation_situation.73`)
- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`)

## Option 3 of 3: Very well, freedom is yours.

Button text key: `STH_occupation_situation.71.c`

### Shows if

The option is only shown if:

- Bajoran Occupation Canon Release Window: **yes**

### Effects

- ***Behind the scenes:***
  - **Every Relation:**
    - Trigger event [STH_occupation_situation.72](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.72.md) after 7 days
- **If the following is true:**
  - **For any country where:**
    - Country flag *"bajoran_republic"* is set
    - Is a subject/vassal
- **Then do:**
  - **Target "bajoran republic":**
    - **Set Subject Of:**
      - Who: None
    - Apply modifier **"Liberation Fever"** for 1000 days
    - Rename to **"Bajoran Provisional Government"**
    - Set country flag *"bajoran_provisional_government"*
    - Remove country flag *"bajoran_republic_resistance_movement"*
    - **The capital planet:**
      - Remove modifier **"Bajoran Resistance Cells"**
      - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
      - Remove modifier **"Occupation"**
      - Remove modifier **"Gallitep Labour Camp"**
      - Remove modifier **"Labor Camps"**
      - +35 Add Planet Devastation
      - Add deposit: **City Ruins**
    - **Create a new leader:**
      - Class: Official
      - Name: Kalem Apren
      - Species: Event Target:BajoranSpecies
      - Gender: Male
      - +60 Set Age
      - +2 Skill
      - **Traits:**
        - Trait: Army Veteran
        - Trait: Agrarian Upbringing
        - Trait: Resistance Fighter
      - **Effect:**
        - Set leader flag *"kalemapren"*
        - Set leader flag *"stnh_hero_leader"*
        - Remember this as target *"bajoran_leader_temp"*
    - Assign leader: Target "bajoran leader temp"
- **Otherwise:**
  - *Log: "Updated Bajoran Country updated"*
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Bajor
    - **Create a new country:**
      - Name: Bajoran Provisional Government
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
          - customcolor1454
          - customcolor1806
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
        - **Create a new leader:**
          - Class: Official
          - Name: Kalem Apren
          - Species: Event Target:BajoranSpecies
          - Gender: Male
          - +60 Set Age
          - +2 Skill
          - **Traits:**
            - Trait: Army Veteran
            - Trait: Agrarian Upbringing
            - Trait: Resistance Fighter
          - **Effect:**
            - Set leader flag *"kalemapren"*
            - Set leader flag *"stnh_hero_leader"*
            - Remember this as target *"bajoran_leader_temp"*
        - Assign leader: Target "bajoran leader temp"
    - Transfer ownership to: Target "bajoran republic"
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Remove modifier **"Occupation"**
    - Remove modifier **"Gallitep Labour Camp"**
    - Remove modifier **"Labor Camps"**
    - +35 Add Planet Devastation
    - Add deposit: **City Ruins**
    - Apply modifier **"Liberation Fever"** for 1000 days
    - **The star system:**
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "bajoran republic"
- Sth Bajoran Occupation Release Cleanup: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Bajoran Freedom Granted](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.72.md) (`STH_occupation_situation.72`)

### Flags set

`alpha_beta_empire`, `bajoran_provisional_government`, `bajoran_republic`, `botf_minor`, `custom_start_screen`, `event_spawned`, `generic_ent`, `init_spawned`, `kalemapren`, `sth_medium_galaxy`, `stnh_hero_leader`

## Triggered By (1)

Events that fire this event:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.70.md) (`STH_occupation_situation.70`) - via option 1 "Demand Freedom."

## Triggers (3)

Events this event fires:

- [Bajoran Freedom Granted](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.72.md) (`STH_occupation_situation.72`) - from option 3
- [Bajoran Freedom Rejected](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.73.md) (`STH_occupation_situation.73`) - from option 1, option 2
- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`) - from option 1, option 2

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`)
- depth 3: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) (`STH_occupation_situation.71`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `bajoran_provisional_government`, `bajoran_republic`, `botf_minor`, `custom_start_screen`, `event_spawned`, `generic_ent`, `init_spawned`, `kalemapren`, `sth_medium_galaxy`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
