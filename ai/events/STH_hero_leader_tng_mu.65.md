# STH_hero_leader_tng_mu.65

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.65`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.65](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.65)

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

- Country flag *"bajoran_republic"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "bajoranSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 61
  - Is Member World: **no**
  - **Not:** Country flag *"kiranerys_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:BajoranSpecies
    - Name: Kira Nerys
    - Gender: Female
    - +19 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Ethic: Spiritualist
    - Custom Description: Kira Nerys, born on Bajor, was a major, later a colonel, in the Bajoran militia after years in the Bajoran resistance during the Cardassian occupation.
    - **Traits:**
      - Trait: Eager
      - Trait: Unyielding
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kiranerys"*
      - Change Leader Portrait: Kira Nerys
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Freedom Fighter
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2343
  - Set country flag *"kiranerys_spawned"*
  - *Log: "Kira Spawned"*
- **If the following is true:**
  - Years passed: 63
  - Is Member World: **no**
  - **Not:** Country flag *"rolaren_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:BajoranSpecies
    - Name: Ro Laren
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Custom Description: A survivor of the Cardassian occupation of Bajor, Ro had a tumultuous career within Starfleet.
    - **Traits:**
      - Trait: Aggressive
      - Trait: Squadron Leader
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"rolaren"*
      - Change Leader Portrait: Ro Laren
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Freedom Fighter
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2340
  - Set country flag *"rolaren_spawned"*
  - *Log: "Ro Laren Spawned"*
- **If the following is true:**
  - Years passed: 45
  - Is Member World: **no**
  - **Not:** Country flag *"kaiopaka_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:BajoranSpecies
    - Name: Opaka Sulan
    - Gender: Female
    - +30 Set Age
    - +3 Skill
    - Background Ethic: Fanatic Spiritualist
    - **Traits:**
      - Trait: Corrupt
      - Trait: Decisive Action
      - Trait: Vedek
    - **Effect:**
      - Recruitable: **yes**
      - Promote Bajoran Kai: **yes**
      - Set leader flag *"kaiopaka"*
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Bajoran Ranjen
  - Set country flag *"kaiopaka_spawned"*
  - *Log: "Kai Winn Spawned"*
- **If the following is true:**
  - Years passed: 49
  - Is Member World: **no**
  - **Not:** Country flag *"kaiwinn_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:BajoranSpecies
    - Name: Winn Adami
    - Gender: Female
    - +23 Set Age
    - +3 Skill
    - Background Ethic: Fanatic Spiritualist
    - **Traits:**
      - Trait: Corrupt
      - Trait: Decisive Action
      - Trait: Stubborn Negotiator
      - Trait: Vedek
    - **Effect:**
      - Recruitable: **yes**
      - Promote Bajoran Kai: **yes**
      - Set leader flag *"kaiwinn"*
      - Change Leader Portrait: Kai Winn
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Bajoran Ranjen
  - Set country flag *"kaiwinn_spawned"*
  - *Log: "Kai Winn Spawned"*
- **If the following is true:**
  - Years passed: 52
  - Is Member World: **no**
  - **Not:** Country flag *"shakaaredon_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:BajoranSpecies
    - Name: Shakaar Edon
    - Gender: Male
    - +23 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Army Veteran
      - Trait: Agrarian Upbringing
      - Trait: Righteous
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"shakaaredon"*
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Freedom Fighter
      - Change Leader Portrait: CharShakaar
  - Set country flag *"shakaaredon_spawned"*
  - *Log: "Shakaar Spawned"*
- **If the following is true:**
  - Years passed: 55
  - Is Member World: **no**
  - **Not:** Country flag *"bareilantos_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:BajoranSpecies
    - Name: Bareil Antos
    - Gender: Male
    - +26 Set Age
    - +2 Skill
    - Background Ethic: Fanatic Spiritualist
    - **Traits:**
      - Trait: Righteous
      - Trait: Righteous
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"bareilantos"*
      - Make Vedek: **yes**
      - Change Leader Portrait: CharBareil
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Bajoran Ranjen
  - Set country flag *"bareilantos_spawned"*
  - *Log: "Bareil Spawned"*
- **If the following is true:**
  - Years passed: 33
  - Is Member World: **no**
  - **Not:** Country flag *"bajorkrim_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:BajoranSpecies
    - Name: Krim
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - Background Ethic: Fanatic Spiritualist
    - **Traits:**
      - Trait: Invader
      - Trait: Army Logistician
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"bajorkrim"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"bajorkrim_spawned"*
  - *Log: "Krim Spawned"*
- **If the following is true:**
  - Years passed: 70
  - Is Member World: **no**
  - **Not:** Country flag *"eligdekon_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:BajoranSpecies
    - Name: Elig Dekon
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Maniacal
      - Trait: Expertise: Biology
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eligdekon"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"eligdekon_spawned"*
  - *Log: "Elig Spawned"*
- **If the following is true:**
  - Years passed: 95
  - Is Member World: **no**
  - **Not:** Country flag *"lt_shaxs_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:BajoranSpecies
    - Name: Shax
    - Gender: Male
    - +45 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Aggressive
      - Trait: Security Chief
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"lt_shaxs"*
      - Change Leader Portrait: CharShax
      - Generic Hero Recruit Message: **yes**
      - Change Background Job: Freedom Fighter
  - Set country flag *"lt_shaxs_spawned"*
  - *Log: "Shax Spawned"*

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
- depth 5: [`STH_hero_leader_tng_mu.65`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.65.md) <- **this event**

## Flags set by this event

`bajorkrim`, `bajorkrim_spawned`, `bareilantos`, `bareilantos_spawned`, `eligdekon`, `eligdekon_spawned`, `kaiopaka`, `kaiopaka_spawned`, `kaiwinn`, `kaiwinn_spawned`, `kiranerys`, `kiranerys_spawned`, `lt_shaxs`, `lt_shaxs_spawned`, `rolaren`, `rolaren_spawned`, `shakaaredon`, `shakaaredon_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
