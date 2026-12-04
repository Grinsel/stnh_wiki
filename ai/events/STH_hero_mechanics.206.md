# Ms Vale, I presume?

- **Type:** Event
- **ID:** `STH_hero_mechanics.206`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.206](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.206)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Ms Vale, I presume? (text key `STH_hero_mechanics.206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_luna_ship` ([image](https://www.stnewhorizons.org/pictures/luna_ship.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Christine Vale has served with many of the finest Captains in Starfleet, before being promoted to XO, her recent service record, and acts of great service during \[recruitment_leader.GetName\]'s expedition has earned her a chance to take the Captain's chair herself.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"willriker"* is set OR Leader flag *"deannatroi"* is set OR Leader flag *"christinevale"* is set OR Leader flag *"tuvok"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Commander Vale.
2. They should remain in their post.

## Option 1 of 2: Recruit Commander Vale.

Button text key: `STH_hero_mechanics.206.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Christine Vale
  - Gender: Female
  - +31 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Christine Vale was born on Izar, where her mother was a peace officer. Vale followed in her mother's footsteps, becoming a peace officer, working with a Starfleet security officer inspired her to join Starfleet where she quickly climbed the ranks.
  - Background Planet: Event Target:DenevaPlanet
  - **Traits:**
    - Trait: Adaptable
    - Trait: Resilient
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"christinevale"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: CharVale
    - Change Background Job: Starfleet Commander
    - **If the following is true:**
      - Has Tng Era Scenario: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2343
    - **If the following is true:**
      - Has Tng Era Scenario: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2343
- Set country flag *"christinevale_spawned"*
- *Log: "Vale Spawned"*

### Flags set

`christinevale`, `christinevale_spawned`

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
- depth 1: [Ms Vale, I presume?](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.206.md) (`STH_hero_mechanics.206`) <- **this event**

## Flags set by this event

`christinevale`, `christinevale_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
