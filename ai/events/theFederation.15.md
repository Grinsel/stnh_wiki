# New leaders to join the Federation

- **Type:** Event
- **ID:** `theFederation.15`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.15](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** New leaders to join the Federation (text key `theFederation.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_FederationLeaders` ([image](https://www.stnewhorizons.org/pictures/FederationLeaders.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Following the signing of the Federation Charter, a number of influential leaders from each of the founding worlds have stepped forward to join the fledgling United Federation of Planets services and its new deep space exploratory and defense service, Starfleet. From this point forward the Federation members will pool their resources and the best and brightest from each world will be encouraged to serve the Federation and Starfleet Command.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - Remember this as target *"ufp_location"*
- **If the following is true:**
  - **For any country where:**
    - Is United Earth Ufp: **yes**
    - Is AI-controlled
    - Country type is **Ufp Member World**
- **Then do:**
  - Set country flag *"ue_ufp"*
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:DenobulanSpecies
    - Name: Phlox
    - Gender: Male
    - +45 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - Background Ethic: Xenophile
    - Custom Catch Phrase: If you're going to try to embrace new worlds, you must try to embrace new ideas.
    - Custom Description: Phlox was born sometime in the late 21st century on Denobula, in the Denobula Triaxa system becoming a physician circa 2115.
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"phlox"*
      - Change Background Job: Medical Intern
      - Change Leader Portrait: CharPhlox
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"jonathanArcher"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Event Target:HumanSpecies
      - Name: Jonathan Archer
      - Gender: Male
      - +45 Set Age
      - +3 Skill
      - Randomize Traits: **no**
      - Background Ethic: Xenophile
      - Custom Catch Phrase: We're going to stumble, make mistakes... I'm sure more than a few before we find our footing. But we're going to learn from those mistakes. That's what being Human is all about.
      - Custom Description: Son of renowned warp engineer Henry Archer, he took his father's engine and humanity's dreams further than anyone believed possible. Considered by many to be the greatest explorer of the 22nd century.
      - **Traits:**
        - Trait: Roamer
        - Trait: Scout
        - Trait: Prized Beagle
        - Trait: Elite Admiral
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"jonathanArcher"*
        - Set leader flag *"sthero"*
        - Set leader flag *"leader_boost"*
        - Change Leader Portrait: Jon Archer
        - Hero Recruit Message: **yes**
        - Change Background Job: Test Pilot
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:HumanSpecies
      - Name: Nathan Samuels
      - Gender: Male
      - +45 Set Age
      - +2 Skill
      - **Traits:**
        - Trait: Frontier Spirit
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"leader_boost"*
        - Set leader flag *"nathanSamuels"*
        - Hero Recruit Message: **yes**
        - Change Background Job: Government Employee
        - Change Leader Portrait: Leader Male 01
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Spawn Legend Intrepid: **yes**
    - **Pick a random owned fleet:**
      - **Where:**
        - **For any owned ship where:**
          - Ship flag *"nx_01"* is set
      - Transfer control to: The root scope
      - Transfer ownership to: The root scope
- **If the following is true:**
  - **For any country where:**
    - Is a Vulcan story empire
    - Is AI-controlled
    - Country type is **Ufp Member World**
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VulcanSpecies
    - Name: Soval
    - Gender: Male
    - +169 Set Age
    - +3 Skill
    - Custom Description: Soval was the Vulcan ambassador to Earth from the 2120s to the 2150s before becoming a key member of the fledgling United Federation of Planets.
    - Background Ethic: Pacifist
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Diplomat
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"soval"*
      - Change Leader Portrait: CharSoval
      - Hero Recruit Message: **yes**
      - Change Background Job: Senior Ambassador
  - **If the following is true:**
    - **None of these:**
      - **For any owned leader where:**
        - Leader flag *"tpol"* is set
      - **Any Pool Leader:**
        - Leader flag *"tpol"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Event Target:VulcanSpecies
      - Name: T'Pol
      - Gender: Female
      - +40 Set Age
      - +2 Skill
      - Custom Catch Phrase: My experience with Humans is limited, but I've come to learn that they are quite resourceful.
      - Custom Description: Born 2088 on Vulcan, T'Pol became the first non-human officer to serve in United Earth's Starfleet, her brilliant scientific mind aiding the crew of the NX-01 on many occassions.
      - Background Ethic: Pacifist
      - Randomize Traits: **no**
      - **Traits:**
        - Trait: Legendary Admiral
        - Trait: Meticulous
        - Trait: Intellectual
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"fixPortrait"*
        - Change Leader Portrait: T'Pol (Mirror)
        - Set leader flag *"sthero1"*
        - Set leader flag *"tpol"*
        - Hero Recruit Message: **yes**
        - Change Background Job: Chief Science Officer
        - **Change Leader Birthday:**
          - BIRTHDAY: 2088
  - **If the following is true:**
    - **None of these:**
      - **For any owned leader where:**
        - Leader flag *"phlox"* is set
      - **Any Pool Leader:**
        - Leader flag *"phlox"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Event Target:DenobulanSpecies
      - Name: Phlox
      - Gender: Male
      - +45 Set Age
      - +3 Skill
      - Randomize Traits: **no**
      - Background Ethic: Xenophile
      - Custom Catch Phrase: If you're going to try to embrace new worlds, you must try to embrace new ideas.
      - Custom Description: Phlox was born sometime in the late 21st century on Denobula, in the Denobula Triaxa system becoming a physician circa 2115.
      - **Traits:**
        - Trait: Medical Consultant
        - Trait: Intellectual
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"phlox"*
        - Change Background Job: Medical Intern
        - Change Leader Portrait: CharPhlox
  - Spawn Hero Ship ENT VUL UFP: **yes**
- **If the following is true:**
  - **For any country where:**
    - Country flag *"andorian_empire"* is set
    - Is AI-controlled
    - Country type is **Ufp Member World**
- **Then do:**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"thylekShran"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:AndorianSpecies
      - Name: Thy'Lek Shran
      - Gender: Male
      - +47 Set Age
      - +3 Skill
      - Randomize Traits: **no**
      - Background Ethic: Militarist
      - Custom Catch Phrase: And tell Archer, we're not even anymore. He owes me!
      - Custom Description: Thy'lek Shran was an Andorian commander in the Imperial Guard in the 2150s. Despite a rocky start with humanity, he became one of its greatest supporters and allies.
      - **Traits:**
        - Trait: Aggressive
        - Trait: Unyielding
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"thylekShran"*
        - Hero Recruit Message: **yes**
        - Change Leader Portrait: CharShran
        - Change Background Job: Commanding Officer
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:AenarSpecies
    - Name: Jhamel
    - Gender: Female
    - +30 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Careful
      - Trait: Expertise: Psionics
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"jhamel"*
      - Hero Recruit Message: **yes**
      - Change Background Job: None
  - Spawn Hero Ship ENT ADR UFP: **yes**
- **If the following is true:**
  - **For any country where:**
    - Country flag *"tellarian_technocracy"* is set
    - Is AI-controlled
    - Country type is **Ufp Member World**
- **Then do:**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"tellargral"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:TellariteSpecies
      - Name: Gora Bim Gral
      - Gender: Male
      - +59 Set Age
      - +3 Skill
      - Randomize Traits: **no**
      - **Traits:**
        - Trait: Wall Builder
        - Trait: Retired Fleet Officer
        - Trait: Diplomat
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"tellargral"*
        - Hero Recruit Message: **yes**
        - Change Leader Portrait: CharGral
        - Change Background Job: Senior Ambassador
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TellariteSpecies
    - Name: Skalaar
    - Gender: Male
    - +40 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Engineer
      - Trait: Expertise: Computing
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"tellarskalaar"*
      - Hero Recruit Message: **yes**
      - Change Background Job: Engineer Officer
  - **If the following is true:**
    - **None of these:**
      - **For any owned leader where:**
        - Leader flag *"phlox"* is set
      - **Any Pool Leader:**
        - Leader flag *"phlox"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Event Target:DenobulanSpecies
      - Name: Phlox
      - Gender: Male
      - +45 Set Age
      - +3 Skill
      - Randomize Traits: **no**
      - Background Ethic: Xenophile
      - Custom Catch Phrase: If you're going to try to embrace new worlds, you must try to embrace new ideas.
      - Custom Description: Phlox was born sometime in the late 21st century on Denobula, in the Denobula Triaxa system becoming a physician circa 2115.
      - **Traits:**
        - Trait: Medical Consultant
        - Trait: Intellectual
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"fixPortrait"*
        - Set leader flag *"phlox"*
        - Change Background Job: Medical Intern
        - Change Leader Portrait: CharPhlox
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Spawn Legend Pralim UFP: **yes**

## Options (1)

1. Welcome to the Federation's service.

## Option 1 of 1: Welcome to the Federation's service.

Button text key: `theFederation.15.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 100`
        - Global flag *"galactic_war_YES"* is set
      - **Pick a random country:**
        - **Where:**
          - Country flag *"romulan_star_empire"* is set
        - Trigger event [STH_war_story.30](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) after 180 days (random delay up to 30 days)
      - Set global flag *"earth_romulan_war_pending"*
    - **50:**

### Triggers events

- [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`)

### Flags set

`earth_romulan_war_pending`

## Triggered By (1)

Events that fire this event:

- [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)
- depth 19: [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`)
- depth 20: [New leaders to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.15.md) (`theFederation.15`) <- **this event**

## Flags set by this event

`earth_romulan_war_pending`, `fixPortrait`, `jhamel`, `jonathanArcher`, `leader_boost`, `nathanSamuels`, `phlox`, `soval`, `sthero`, `sthero1`, `tellargral`, `tellarskalaar`, `thylekShran`, `tpol`, `ue_ufp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
