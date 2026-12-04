# The Star Gazer

- **Type:** Event
- **ID:** `STH_hero_mechanics.208`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.208](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** The Star Gazer (text key `STH_hero_mechanics.208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_LaSirena` ([image](https://www.stnewhorizons.org/pictures/la_sirena.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Raffi has served loyally under Jean-Luc Picard for many years, becoming his new number one and whilst certain temptations always remain close to the surface, few have as keen an eye as Raffi for spotting suspicious activity. If 'J.L' believes she is ready to take the next step, perhaps a greater role in the fleet has been earned.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 210
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 60
- **For any owned leader where:**
  - Leader flag *"jeanlucPicard"* is set
  - Has trait **On an Expedition**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jeanlucPicard"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Raffi.
2. They should remain in their post.

## Option 1 of 2: Recruit Raffi.

Button text key: `STH_hero_mechanics.208.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Raffaela Musiker
  - Gender: Female
  - +22 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Militarist
  - Custom Catch Phrase: There Has To Be Something. Some Last, Desperate, Wild Solution.
  - Custom Description: Served under Admiral Jean-Luc Picard until the end of the Romulan Rescue effort, overcoming addiction and paranoia, but remaining a talented officer and intelligence operative.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Engineer
    - Trait: Unyielding
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"raffaelamusiker"*
    - Change Leader Portrait: Raffi Musiker
    - Hero Recruit Message: **yes**
    - Change Background Job: Intelligence Officer
    - **If the following is true:**
      - Has Tng Era Scenario: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2353
    - **If the following is true:**
      - Has Tng Era Scenario: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2353
- Set country flag *"raffaelamusiker_spawned"*
- *Log: "Raffi Spawned"*

### Flags set

`raffaelamusiker`, `raffaelamusiker_spawned`

## Option 2 of 2: They should remain in their post.

Button text key: `STH_hero_mechanics.201.b`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [The Star Gazer](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.208.md) (`STH_hero_mechanics.208`) <- **this event**

## Flags set by this event

`raffaelamusiker`, `raffaelamusiker_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
