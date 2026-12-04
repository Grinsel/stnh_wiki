# First Android in Starfleet

- **Type:** Event
- **ID:** `STH_hero_age.29`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.29](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** First Android in Starfleet (text key `STH_hero_age.29.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_theAndroid4` ([image](https://www.stnewhorizons.org/pictures/theAndroid4.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Following years of dedicated service to Starfleet, the Android known as Data has put in a request for a promotion and a command of his own. Data has an implecable service record, but not everyone in the fleet would be comfortable following the command of an artificial lifeform.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 227
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 79
- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"androidData"* is set
  - Has Total Skill: at least 4

## Options (3)

1. Data deserves his command.
2. This position is not for him.
3. Become Science Hero Admiral.

## Option 1 of 3: Data deserves his command.

Button text key: `STH_hero_age.29.a`

**Tooltip:** *Convert Data to an Admiral capable of leading military ships. We will need to recruit him from the leader pool once again.* (key `STH_hero_age.29.a.tooltip`)

### Effects

- Medium Fixed Unity Cost: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"androidData"* is set
  - Change Leader Class: Commander
  - Remove All Traits: **yes**
  - Gain trait: **Elite Admiral**
  - Gain trait: **Experienced Diplomat**
  - Gain trait: **Data**
  - Gain trait: **Fleet Logistician**
  - Gain trait: **Career Leader**
  - +100 Add Experience

## Option 2 of 3: This position is not for him.

Button text key: `STH_hero_age.29.b`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"androidData"* is set
  - +200 Add Experience

## Option 3 of 3: Become Science Hero Admiral.

Button text key: `STH_hero_age.29.c`

**Tooltip:** *Add the 'Hero Admiral' Trait, but remain scientist leader class.* (key `STH_hero_age.29.c.tooltip`)

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"androidData"* is set
  - Gain trait: **Elite Admiral**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
