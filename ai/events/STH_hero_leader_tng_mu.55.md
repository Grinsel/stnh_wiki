# STH_hero_leader_tng_mu.55

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.55`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.55](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set
- Is Member World: **no**
- Target "ferengiSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 29
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"zek_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:FerengiSpecies
    - Name: Zek
    - Gender: Male
    - +20 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Energy Tycoon
      - Trait: Resilient
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"zek"*
      - Terran Hero Recruit Message: **yes**
      - Change Leader Portrait: CharZek
  - Set country flag *"zek_spawned"*
  - *Log: "Zek Spawned"*
- **If the following is true:**
  - Years passed: 40
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"brunt_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:FerengiSpecies
    - Name: Brunt
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Iron Fist
      - Trait: Corrupt
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"brunt"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"brunt_spawned"*
  - *Log: "Brunt Spawned"*
- **If the following is true:**
  - Years passed: 35
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"ishka_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:FerengiSpecies
    - Name: Ishka
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Trading Background
      - Trait: Agrarian Upbringing
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"ishka"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"ishka_spawned"*
  - *Log: "Moogie Spawned"*
- **If the following is true:**
  - Years passed: 60
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"fergaila_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:FerengiSpecies
    - Name: Gaila
    - Gender: Male
    - +23 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Decisive Action
      - Trait: Suspected Arms Dealer
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"fergaila"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"fergaila_spawned"*
  - *Log: "Gaila Spawned"*
- **If the following is true:**
  - Years passed: 55
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"rom_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:FerengiSpecies
    - Name: Rom
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - Background Ethic: Materialist
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Eager
      - Trait: Expertise: Computing
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"stengineer"*
      - Set leader flag *"rom"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"rom_spawned"*
  - *Log: "Rom Spawned"*
- **If the following is true:**
  - Years passed: 51
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"quark_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:FerengiSpecies
    - Name: Quark
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - Background Ethic: Materialist
    - Custom Catch Phrase: Every once in a while, declare peace. It confuses the hell out of your enemies.
    - Custom Description: Quark was born on Ferenginar to Keldar and Ishka; he had one younger brother, Rom.
    - **Traits:**
      - Trait: Trading Background
      - Trait: Energy Tycoon
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"quark"*
      - Terran Hero Recruit Message: **yes**
      - Change Background Job: Ship Chef
      - Change Leader Portrait: CharQuark
  - Set country flag *"quark_spawned"*
  - *Log: "Quark Spawned"*
- **If the following is true:**
  - Years passed: 180
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:FerengiSpecies
    - Name: Bok
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Unyielding
      - Trait: Mercenary Warrior
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"bok"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"bok_spawned"*
  - *Log: "Bok Spawned"*
- **If the following is true:**
  - Years passed: 60
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"bractor_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:FerengiSpecies
    - Name: Bractor
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Gale-Speed
      - Trait: Mercenary Warrior
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"bractor"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"bractor_spawned"*
  - *Log: "Bractor Spawned"*
- **If the following is true:**
  - Years passed: 77
  - Country flag *"ferengi_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "ferengiSpecies" exists
  - **Not:** Country flag *"sneed_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:FerengiSpecies
    - Name: Sneed
    - Gender: Male
    - +25 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Suspected Arms Dealer
      - Trait: Trading Background
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"sneed"*
      - Terran Hero Recruit Message: **yes**
  - Set country flag *"sneed_spawned"*
  - *Log: "Sneed Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader_tng_mu.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader3.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md)
- depth 2: [`STH_occupation_situation.100`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.100.md)
- depth 3: [`STH_hero_leader_tng_mu.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md)
- depth 4: [`STH_hero_leader_tng_mu.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.1.md)
- depth 5: [`STH_hero_leader_tng_mu.55`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.55.md) <- **this event**

## Flags set by this event

`bok`, `bok_spawned`, `bractor`, `bractor_spawned`, `brunt`, `brunt_spawned`, `fergaila`, `fergaila_spawned`, `ishka`, `ishka_spawned`, `quark`, `quark_spawned`, `rom`, `rom_spawned`, `sneed`, `sneed_spawned`, `stengineer`, `zek`, `zek_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
