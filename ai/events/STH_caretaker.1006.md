# The Endgame - Home

- **Type:** Event
- **ID:** `STH_caretaker.1006`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1006](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Endgame - Home (text key `STH_caretaker.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Now that the crew of Voyager has had a chance to reunite with their families, and reports have been submitted. It is time to reward those members of the crew that made outstanding contributions and represented everything that Starfleet strives to be.

## Description variant 2 of 3

Now that the crew of Havra has had a chance to reunite with their families, and reports have been submitted. It is time to reward those members of the crew that made outstanding contributions and represented everything that makes the Romulan race superior.

## Description variant 3 of 3

Now that the crew of the Vetar has had a chance to reunite with their families, and reports have been submitted. It is time to reward those members of the crew that made outstanding contributions and represented everything that makes us proud to be Cardassian.

## Trigger Conditions

The event can only fire if:

- Country flag *"VOY_ship_Home"* is set
- **Any one of:**
  - Country flag *"VOY_bonus_crew_caretaker"* is set
  - **Not:** Country flag *"VOY_crew_science_dead"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - **Not:** Country flag *"delta_alien_dead"* is set
- **Then do:**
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
- **If the following is true:**
  - **The owner:**
    - **Not:** Country flag *"VOY_crew_science_dead"* is set
- **Then do:**
  - Set country flag *"recruited_voy_commander"*
  - Trigger event [STH_hero_leader.41](https://www.stnewhorizons.org/ai/events/STH_hero_leader.41.md) after 2 days
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kathrynJaneway"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Legendary Leader
    - Species: Event Target:HumanSpecies
    - Name: Kathryn Janeway
    - Gender: Female
    - +40 Set Age
    - +4 Skill
    - Randomize Traits: **no**
    - Background Ethic: Egalitarian
    - Custom Catch Phrase: It's never easy... but if we turn our backs on our principles we stop being human.
    - Custom Description: Admiral Janeway, born Bloomington, Indiana, Earth was a principle and dedicated Starfleet Captain, who travelled the galaxy to get her crew home safely.
    - **Traits:**
      - Trait: Elite Admiral
      - Trait: Scout
      - Trait: Intrepid Leader
      - Trait: Rear Admiral
    - **Effect:**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"kathrynJaneway"*
      - Change Leader Portrait: Kathryn Janeway
      - Hero Recruit Message: **yes**
      - Change Background Job: Chief Science Officer
      - **If the following is true:**
        - Is Tng Era: **no**
      - **Then do:**
        - **Change Leader Birthday:**
          - BIRTHDAY: 2336
      - **If the following is true:**
        - Is Tng Era: **yes**
      - **Then do:**
        - **Change Leader Birthday2:**
          - BIRTHDAY: 2336
  - **The newly created leader:**
    - Remember this globally as target *"intrepidAdmiral"*
  - ***Behind the scenes:***
    - Trigger event [STH_caretaker.2000](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md) after 360 days (random delay up to 30 days)
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"voyager"* is set
    - Assign leader: Target "intrepidAdmiral"
- **If the following is true:**
  - Country flag *"cardassian_union"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"amanevek"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Legendary Leader
    - Species: Event Target:CardassianSpecies
    - Name: Aman Evek
    - Gender: Male
    - +30 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Unyielding
      - Trait: Resilient
      - Trait: Intrepid Leader
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"amanevek"*
      - Hero Recruit Message: **yes**
  - **The newly created leader:**
    - Remember this globally as target *"intrepidAdmiral_card"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"vetar"* is set
    - Assign leader: Target "intrepidAdmiral card"
- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"rekhar"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Legendary Leader
    - Species: Event Target:RomulanSpecies
    - Name: Idrys Rekhar
    - Gender: Female
    - +28 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Meticulous
      - Trait: Tal Shiar Operative
      - Trait: Intrepid Leader
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"rekhar"*
      - Hero Recruit Message: **yes**
  - **The newly created leader:**
    - Remember this globally as target *"intrepidAdmiral_rom"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"havra"* is set
    - Assign leader: Target "intrepidAdmiral rom"

## Options (1)

1. Well deserved.

## Option 1 of 1: Well deserved.

Button text key: `STH_caretaker.1006.a`

### Effects

- Set country flag *"caretaker_ship_returned"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

### Flags set

`caretaker_ship_returned`

## Triggered By (1)

Events that fire this event:

- [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`) - via option 1 "Set a course... for home."

## Triggers (2)

Events this event fires:

- [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md) - from the event's own effects (not a specific option)
- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.41.md) (`STH_hero_leader.41`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`) <- **this event**

## Flags set by this event

`amanevek`, `caretaker_ship_returned`, `fixPortrait`, `kathrynJaneway`, `recruited_voy_commander`, `rekhar`, `talaxianneelix`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
