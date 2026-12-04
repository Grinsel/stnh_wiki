# Home

- **Type:** Event
- **ID:** `STH_caretaker.1001`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1001](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Home (text key `STH_caretaker.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The Caretaker, true to his word creates a second wave sending the ship 70,000 light years home. The crew were relieved to return back to familiar stars, however only time will tell what impact our brief visit to the Delta Quadrant will have.

## Description variant 2 of 3

The Caretaker, true to his word creates a second wave sending the ship 70,000 light years home. The crew were relieved to return back to familiar stars, however only time will tell what impact our brief visit to the Delta Quadrant will have.

## Description variant 3 of 3

The Caretaker, true to his word creates a second wave sending the ship 70,000 light years home. The crew were relieved to return back to familiar stars, however only time will tell what impact our brief visit to the Delta Quadrant will have.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ship_home"*
- Set country flag *"caretaker_event_end"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

## Options (3)

1. The journey ends.
2. The journey ends.
3. The journey ends.

## Option 1 of 3: The journey ends.

Button text key: `STH_caretaker.1001.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"saved_delta_alien"* is set

### Effects

- **The owner:**
  - Spawn Hero Ship VOY FED: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: The root scope -> The owner
    - **Set Location:**
      - **Target:** Root.capital_scope
      - +100 Distance
      - Angle:
    - Assign leader: Target "intrepidAdmiral"
    - Set fleet flag *"voyager_returned"*
  - **The newly created leader:**
    - Gain trait: **Delta Visitor**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TalaxianSpecies
    - Name:
    - Gender: Male
    - +20 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Lethargic
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"talaxianneelix"*
      - Hero Recruit Message: **yes**

### Flags set

`talaxianneelix`, `voyager_returned`

## Option 2 of 3: The journey ends.

Button text key: `STH_caretaker.1001.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set
- Country flag *"saved_delta_alien"* is set

### Effects

- **The owner:**
  - Spawn Hero Ship VOY CARD: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: The root scope -> The owner
    - **Set Location:**
      - **Target:** Root.capital_scope
      - +100 Distance
      - Angle:
    - Assign leader: Target "intrepidAdmiral card"
    - Set fleet flag *"vetar_returned"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TalaxianSpecies
    - Name:
    - Gender: Male
    - +20 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Lethargic
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"talaxianneelix"*
      - Hero Recruit Message: **yes**

### Flags set

`talaxianneelix`, `vetar_returned`

## Option 3 of 3: The journey ends.

Button text key: `STH_caretaker.1001.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- Country flag *"saved_delta_alien"* is set

### Effects

- **The owner:**
  - Spawn Hero Ship VOY ROM: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: The root scope -> The owner
    - **Set Location:**
      - **Target:** Root.capital_scope
      - +100 Distance
      - Angle:
    - Assign leader: Target "intrepidAdmiral rom"
    - Set fleet flag *"havra_returned"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TalaxianSpecies
    - Name:
    - Gender: Male
    - +20 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Lethargic
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"talaxianneelix"*
      - Hero Recruit Message: **yes**

### Flags set

`havra_returned`, `talaxianneelix`

## Triggered By (4)

Events that fire this event:

- [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md) - via its own effects (not a specific option)
- [`STH_caretaker.24`](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md) - via its own effects (not a specific option)
- [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md) - via its own effects (not a specific option)
- [`STH_caretaker.26`](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md)
- depth 8: [Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1001.md) (`STH_caretaker.1001`) <- **this event**

## Flags set by this event

`caretaker_event_end`, `havra_returned`, `talaxianneelix`, `vetar_returned`, `VOY_ship_home`, `voyager_returned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
