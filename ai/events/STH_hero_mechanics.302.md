# Michael Eddington

- **Type:** Event
- **ID:** `STH_hero_mechanics.302`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.302](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.302)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Michael Eddington (text key `STH_hero_mechanics.302.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `ROOT`
- **Picture:** `cardassian_station_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_station_room.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

While under fire the \[FromFrom.GetName\]'s command crew was incapacitated, Eddington stepped up to the Captain's Chair and took command of the situation ensuring that the \[FromFrom.GetName\] was victorious!

His actions under fire have earned him a recommendation and a leadership position within the fleet.

## Description variant 2 of 2

Following a detailed investigation into an ongoing crime ring, Lieutenant Michael Eddington cracked the case wide open earning a recommendation from his commanding officer \[From.GetName\] and a promotion.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 196
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 66
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"eddington"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"sth_hero_leader_eddington_battle"* is set
- **Then do:**
  - **FromFrom:**
    - **The leader:**
      - Remember this as target *"temp_leader"*
- **If the following is true:**
  - Country flag *"sth_hero_leader_eddington_level"* is set
- **Then do:**
  - **From:**
    - Remember this as target *"temp_leader"*

## Options (2)

1. Promote the Officer.
2. Remain in current role.

## Option 1 of 2: Promote the Officer.

Button text key: `STH_hero_mechanics.302.a`

### Effects

- **If the following is true:**
  - Is Tng Era: **no**
  - Target "humanSpecies" exists
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - **Not:** Country flag *"eddington_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Michael Eddington
    - Gender: Male
    - +25 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Careful
      - Trait: Glory Seeker
      - Trait: Security Officer
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eddington"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: CharEddington
      - Change Background Job: Chief Tactical Officer
      - **Change Leader Birthday:**
        - BIRTHDAY: 2334
  - Set country flag *"eddington_spawned"*
  - *Log: "Eddington Spawned"*
- **If the following is true:**
  - Is Tng Era: **yes**
  - Target "humanSpecies" exists
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - **Not:** Country flag *"eddington_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Michael Eddington
    - Gender: Male
    - +25 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Careful
      - Trait: Glory Seeker
      - Trait: Security Officer
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eddington"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: CharEddington
      - Change Background Job: Chief Tactical Officer
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2334
  - Set country flag *"eddington_spawned"*
  - *Log: "Eddington Spawned"*

### Flags set

`eddington`, `eddington_spawned`

## Option 2 of 2: Remain in current role.

Button text key: `STH_hero_mechanics.302.b`

### Effects

- Set country flag *"eddington_spawned_rejected"*

### Flags set

`eddington_spawned_rejected`

## Triggered By (2)

Events that fire this event:

- [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md) - via its own effects (not a specific option)
- [`STH_hero_mechanics.301`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.301.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md)
- depth 1: [Michael Eddington](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.302.md) (`STH_hero_mechanics.302`) <- **this event**
- depth 1: [Hey, batter, batter, batter, batter, batter](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.303.md) (`STH_hero_mechanics.303`)
- depth 1: [From now on, I'll make sure to give you special attention](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.304.md) (`STH_hero_mechanics.304`)
- depth 1: [I've dreamed of this for so long. Eject.](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.305.md) (`STH_hero_mechanics.305`)
- depth 1: [Congratulations, you look like a scratching post](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.306.md) (`STH_hero_mechanics.306`)
- depth 1: [Vulcan as a...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.307.md) (`STH_hero_mechanics.307`)
- depth 2: [`STH_hero_mechanics.301`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.301.md)

## Flags set by this event

`eddington`, `eddington_spawned`, `eddington_spawned_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
