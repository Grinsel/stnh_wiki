# STH_hero_leader.1000

- **Type:** Event
- **ID:** `STH_hero_leader.1000`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.1000](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.1000)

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

- Is not an Assimilator
- **The source:**
  - Leader Class: Official
  - Num Traits: fewer than 5
  - Has Total Skill: at least 5
  - **Not:** Has trait **Diplomat**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - Leader Class: Official
    - Num Traits: fewer than 5
    - Has Total Skill: at least 5
  - **Then do:**
    - **Randomly choose one of:**
      - **80:**
      - **10:**
        - **Modifier:**
          - `factor = 0`
          - Has trait **Assimilated**
        - **Modifier:**
          - `factor = 1.5`
          - +3 Has Total Skill
        - **Modifier:**
          - `factor = 2.5`
          - +4 Has Total Skill
        - **Modifier:**
          - `factor = 5`
          - Has Total Skill: more than 4
        - Gain trait: **Diplomat**
        - Set leader flag *"has_gained_level_trait"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

## Flags set by this event

`has_gained_level_trait`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
