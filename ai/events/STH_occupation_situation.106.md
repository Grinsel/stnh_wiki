# Bajoran Freedom

- **Type:** Event
- **ID:** `STH_occupation_situation.106`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.106](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajoran Freedom (text key `STH_occupation_situation.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `bajoran_room` ([image](https://www.stnewhorizons.org/pictures/bajoran_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Cardassians, this is your final chance to withdraw your forces from Bajor, your illegal occupation and plunder of our world ends here and now.

## Trigger Conditions

The event can only fire if:

- Cardassian Bajoran Occupation Active: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Give Technology:**
    - Tech: Will of the Prophets
    - Message: **no**
  - Set Country Type: Fail text
  - Establish Communications No Message: Root.Owner
  - Apply opinion modifier *"opinion_world_occupied"* towards Target "cardassian union"
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remove country flag *"occupied_country"*
  - ***Behind the scenes:***
    - Trigger event [STH_bajoran_mechanics.1000](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.1000.md) after 360 days
    - **Add Casus Belli:**
      - Type: Cb Occupation Subject
      - Who: Event Target:Cardassian Union
      - `days = 2000`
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
  - **The newly created leader:**
    - Remember this as target *"bajoran_leader"*
  - **Create a new leader:**
    - Class: Commander
    - Name: Li Nalas
    - Species: Event Target:BajoranSpecies
    - Gender: Male
    - +25 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Army Veteran
      - Trait: Agrarian Upbringing
      - Trait: Resistance Fighter
    - **Effect:**
      - Set leader flag *"linalas"*
      - Set leader flag *"stnh_hero_leader"*
  - **Create a new leader:**
    - Class: Scientist
    - Name: Mora Pol
    - Species: Event Target:BajoranSpecies
    - Gender: Male
    - +45 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Expertise: Biology
    - **Effect:**
      - Set leader flag *"morapol"*
      - Set leader flag *"stnh_hero_leader"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"bajoran_homeworld"* is set
  - **Starbase:**
    - Transfer ownership to: Target "bajoran republic"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remember this as target *"cardassian_contact"*
  - Remove country flag *"world_occupier"*
  - Apply opinion modifier *"opinion_cardassians_disdain"* towards Target "bajoran republic"
  - Remove modifier **"Occupying another world"**
  - **The capital planet:**
    - Remove modifier **"Harvesting a world's resources"**

## Options (3)

1. Cardassia has always been a friend to the Bajoran people...
2. Bajor is no longer worth the effort.
3. Bajor belongs to us.

## Option 1 of 3: Cardassia has always been a friend to the Bajoran people...

Button text key: `STH_occupation_situation.106.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Don't make us laugh Cardassian! You murder our people, you pillidge our world. This ends now.

## Option 2 of 3: Bajor is no longer worth the effort.

Button text key: `STH_occupation_situation.106.b`

### Shows if

The option is only shown if:

- Bajoran Occupation Canon Release Window: **yes**

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"bajoran_republic"* is set
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Remove modifier **"Occupation"**
    - Apply modifier **"Liberation Fever"** for 1000 days
    - Trigger event [STH_occupation_situation.108](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`

### Triggers events

- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`)

## Option 3 of 3: Bajor belongs to us.

Button text key: `STH_occupation_situation.106.c`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"bajoran_republic"* is set
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Rename to **"The Bajoran Resistance"**
    - Remove modifier **"Occupation"**
    - Remove country flag *"bajoran_republic_resistance_movement"*
    - Apply modifier **"Liberation Fever"** for 1000 days
    - Trigger event [STH_occupation_situation.107](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) after 2 days
- **Add Casus Belli:**
  - Type: Cb Occupation
  - Who: Event Target:Bajoran Republic
  - `days = 360`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Cardassia Denies us Liberation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) (`STH_occupation_situation.107`)

## Triggered By (2)

Events that fire this event:

- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`) - via option 1 "Demand the withdrawal of \[bajoran_overlords.GetName\]."
- [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`) - via option 1 "Punish the Bajoran people.", option 2 "Attempt to root out the terrorists."

## Triggers (3)

Events this event fires:

- [`STH_bajoran_mechanics.1000`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.1000.md) - from the event's own effects (not a specific option)
- [Cardassia Denies us Liberation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) (`STH_occupation_situation.107`) - from option 3
- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`) - from option 2

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`) <- **this event**

## Flags set by this event

`kalemapren`, `linalas`, `morapol`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
