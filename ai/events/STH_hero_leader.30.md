# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.30`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.30](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terran_flag` ([image](https://www.stnewhorizons.org/pictures/terran_flag.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Captain Maximilian Forrest was a notable Terran leader in the 2150s. He was the commanding officer of the ISS Enterprise, developing an adversarial relationship with his first officer, Commander Jonathan Archer. Although more harsh and stern than his counterpart in the prime universe, relatively speaking, Forrest seemed to honestly care about the overall well-being of his ship and crew, and was legitimately concerned when a Terran Empire task force was destroyed fighting rebels at Tau Ceti. Should Forrest become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.30 - Forrest Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name: Maxwell Forrest
  - Gender: Male
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - **Traits:**
    - Trait: Cautious
    - Trait: Scout
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: Maxwell Forrest (Mirror)
    - Set leader flag *"sthero"*

### Flags set

`sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Owner Species
  - Name: Maxwell Forrest
  - Gender: Male
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - **Traits:**
    - Trait: Cautious
    - Trait: Scout
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: Maxwell Forrest (Mirror)
    - Set leader flag *"sthero"*

### Flags set

`sthero`

## Flags set by this event

`sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
