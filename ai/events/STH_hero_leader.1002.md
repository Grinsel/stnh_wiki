# STH_hero_leader.1002

- **Type:** Event
- **ID:** `STH_hero_leader.1002`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.1002](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"cardassian_union"* is set
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"klingon_empire"* is set
- **The source:**
  - Is Stnh Commander: OR Leader Class: Scientist
  - Has Total Skill: at least 8
  - Num Traits: fewer than 4
  - **None of these:**
    - Has trait **Assimilated**
    - Has trait **Rear Admiral**
    - Has trait **Fleet Admiral**
    - Has trait **Security Chief**
    - Has trait **Heroic Engineer**
    - Has trait **Communications Officer**
    - Has trait **Communications Specialist**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - Has trait **Assimilated**
      - **Modifier:**
        - `factor = 0`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.5`
        - Has Total Skill: at least 8
      - **Randomly choose one of:**
        - **50:**
          - Gain trait: **Hero**
        - **25:**
          - Gain trait: **Heroic Engineer**
        - **25:**
          - Gain trait: **Security Chief**
        - **25:**
          - Gain trait: **Communications Specialist**
        - **5:**
          - Gain trait: **Rear Admiral**
      - Set leader flag *"has_gained_level_trait"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

## Flags set by this event

`has_gained_level_trait`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
