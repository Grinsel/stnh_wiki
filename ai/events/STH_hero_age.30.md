# STH_hero_age.30

- **Type:** Event
- **ID:** `STH_hero_age.30`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.30](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 90
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 245
- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"androidData"* is set
  - Has Total Skill: at least 5
  - Is Stnh Commander: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"androidData"* is set
  - +200 Add Experience
  - **If the following is true:**
    - Is Stnh Commander: **yes**
    - +4 Has Total Skill
    - **Not:** Has trait **Fleet Captain**
  - **Then do:**
    - Gain trait: **Fleet Captain**
  - **If the following is true:**
    - Is Stnh Commander: **yes**
    - +5 Has Total Skill OR +6 Has Total Skill
    - **Not:** Has trait **Commodore**
  - **Then do:**
    - Lose trait: **Fleet Captain**
    - Gain trait: **Commodore**
  - **If the following is true:**
    - Is Stnh Commander: **yes**
    - Has Total Skill: at least 7
    - **Not:** Has trait **Rear Admiral**
  - **Then do:**
    - Lose trait: **Commodore**
    - Gain trait: **Rear Admiral**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
