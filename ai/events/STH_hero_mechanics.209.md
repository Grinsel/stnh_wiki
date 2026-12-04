# Tasha Yar reporting for duty

- **Type:** Event
- **ID:** `STH_hero_mechanics.209`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.209](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.209)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Tasha Yar reporting for duty (text key `STH_hero_mechanics.209.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTNGEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTNGEra.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

The former Chief of Security onboard the USS Enterprise-D has pulled herself up the ranks of Starfleet, starting with so little but making a name of her own. Whilst serving alongside \[recruitment_leader.GetName\] Yar once again demonstrated her great value.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"tashayar_spawned"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 210
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 61

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jeanlucPicard"* is set OR Leader flag *"androidData"* is set OR Leader flag *"worfLeader"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Tasha Yar.
2. They should remain in their post.

## Option 1 of 2: Recruit Tasha Yar.

Button text key: `STH_hero_mechanics.209.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Tasha Yar
  - Gender: Female
  - +25 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Born on the Turkana IV colony in 2337, Tasha fought her way through adversity to escape and join Starfleet.
  - Background Planet: Event Target:TurkanaPlanet
  - **Traits:**
    - Trait: Security Officer
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"tashayar"*
    - Change Leader Portrait: Tasha Yar
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Tactical Officer
    - Set leader flag *"stnh_hero_leader"*
    - **If the following is true:**
      - Has Tng Era Scenario: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2337
    - **If the following is true:**
      - Has Tng Era Scenario: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2337
- Set country flag *"tashayar_spawned"*
- *Log: "T Yar Spawned"*

### Flags set

`stnh_hero_leader`, `tashayar`, `tashayar_spawned`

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
- depth 1: [Tasha Yar reporting for duty](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.209.md) (`STH_hero_mechanics.209`) <- **this event**

## Flags set by this event

`stnh_hero_leader`, `tashayar`, `tashayar_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
