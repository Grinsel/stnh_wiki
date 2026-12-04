# An honourable opportunity

- **Type:** Event
- **ID:** `STH_hero_age.35`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.35](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** An honourable opportunity (text key `STH_hero_age.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starfleet_klingon` ([image](https://www.stnewhorizons.org/pictures/starfleet_klingon.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Following years of dedicated service to Starfleet security, Worf has demonstrated leadership and the ability to command a crew his peers are recommending that he switches to the command division and put his considerable skills to use in this area.

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"worfLeader"* is set
  - Has Total Skill: at least 3
  - **Not:** Leader flag *"career_decision_complete"* is set

## Options (2)

1. An honourable opportunity.
2. This position is not for him.

## Option 1 of 2: An honourable opportunity.

Button text key: `STH_hero_age.35.a`

### Effects

- Tiny Fixed Unity Cost: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"worfLeader"* is set
  - Set leader flag *"career_decision_complete"*
  - Lose trait: **Security Chief**
  - Gain trait: **Legendary Admiral**
  - Gain trait: **House of Martok**
  - +50 Add Experience

### Flags set

`career_decision_complete`

## Option 2 of 2: This position is not for him.

Button text key: `STH_hero_age.35.b`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"worfLeader"* is set
  - +200 Add Experience
  - Set leader flag *"career_decision_complete"*
  - Gain trait: **House of Martok**

### Flags set

`career_decision_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`career_decision_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
