# STH_tng.9

- **Type:** Event
- **ID:** `STH_tng.9`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.9](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets_tng"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Hikaru Sulu
    - Gender: Male
    - +63 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - Custom Description: Born in San Francisco on Earth, Sulu was a noted Helm's Officer, Captain and later Admiral in Starfleet.
    - Background Planet: Event Target:EarthPlanet
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Hero
      - Trait: Squadron Leader
      - Trait: Fleet Admiral
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"sulu"*
      - Change Leader Portrait: Hikaru Sulu (Old)
      - Set leader flag *"fixPortrait"*
      - Change Background Job: Starfleet Pilot
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2237
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VulcanSpecies
    - Name: Spock
    - Gender: Male
    - +70 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Ethic: Pacifist
    - Custom Description: Born in ShiKahr, Vulcan Spock became one of the most distinguished and respected figures in the history of the United Federation of Planets.
    - Custom Catch Phrase: Born in ShiKahr, Vulcan Spock became one of the most distinguished and respected figures in the history of the United Federation of Planets.
    - Background Planet: Event Target:VulcanPlanet
    - **Traits:**
      - Trait: Ambassador
      - Trait: Spock, son of Sarek
      - Trait: Retired Hero
      - Trait: Fleet Admiral
      - Trait: Legendary Admiral
    - **Effect:**
      - Change Leader Portrait: CharSpock 04
      - Change Background Job: Chief Science Officer
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"spock"*
      - Set leader flag *"sthero1"*
      - Set leader flag *"stnh_hero_leader"*
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2230
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VulcanSpecies
    - Name: Tuvok
    - Gender: Male
    - +30 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Ethic: Pacifist
    - Custom Description: Tuvok was born on Vulcan and has had a distinguished career in Starfleet, serving on multiple vessels and prominently as Tactical Officer on the USS Voyager.
    - Background Planet: Event Target:VulcanPlanet
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Cautious
      - Trait: Security Chief
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"tuvok"*
      - Change Leader Portrait: MirrorTuvok
      - Change Background Job: Chief Tactical Officer
      - Set leader flag *"stnh_hero_leader"*
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2264
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Curzon Dax
    - Gender: Male
    - +21 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Diplomat
      - Trait: Dax Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Change Leader Portrait: CharCurzonDax
      - Recruitable: **yes**
      - Set leader flag *"curzondax"*
      - Set leader flag *"dax"*
      - Change Background Job: Senior Ambassador
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VulcanSpecies
    - Name: Saavik
    - Gender: Female
    - +55 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Roamer
      - Trait: Cautious
      - Trait: Archaeologist
    - **Effect:**
      - Recruitable: **yes**
      - Change Background Job: Chief Science Officer
      - Set leader flag *"saavik"*
      - Change Leader Portrait: CharSaavik
      - Set leader flag *"stnh_hero_leader"*
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2264
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KlingonSpecies
    - Name: Azetbur
    - Gender: Female
    - +45 Set Age
    - +3 Skill
    - Background Planet: Event Target:QunosPlanet
    - **Traits:**
      - Trait: Reformer
      - Trait: House of Gorkon
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"AzetburLeader"*
  - **The newly created leader:**
    - Remember this globally as target *"AzetburLeader"*
  - Set Leader: Event Target:AzetburLeader
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Give Technology:**
    - Tech: The Agility of the Cone
  - **Give Technology:**
    - Tech: The Geometry of the Pyramid
  - **Give Technology:**
    - Tech: The Perfection of the Sphere
  - **Give Technology:**
    - Tech: The Intricacy of the Diamond
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Event Target:BorgCollective
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Event Target:BorgCollective
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Event Target:BorgCollective

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 3 "Create recommended Minors and Warp-Capables.", option 4 "Create all Minors and Warp-Capables."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.9`](https://www.stnewhorizons.org/ai/events/STH_tng.9.md) <- **this event**

## Flags set by this event

`AzetburLeader`, `curzondax`, `dax`, `fixPortrait`, `saavik`, `spock`, `sthero1`, `stnh_hero_leader`, `sulu`, `tuvok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
