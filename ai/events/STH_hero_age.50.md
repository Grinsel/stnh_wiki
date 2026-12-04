# The Logical Next Step

- **Type:** Event
- **ID:** `STH_hero_age.50`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.50](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** The Logical Next Step (text key `STH_hero_age.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ambassador_spock` ([image](https://www.stnewhorizons.org/pictures/ambassador_spock.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Admiral Spock has served Starfleet with distinction for more years than almost any other commander in the fleet. As a distinguished officer, it is time for him to make the career decision that he has earnt.

Remain within Starfleet, use his considerable political might as an Ambassador (governor) or retire from public life. The needs of the many really do outweigh the needs of the few... or the one.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 209
- Has Tng Era Scenario: **no**
- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"spock"* is set
  - Leader Age: at least 140
  - Has Total Skill: more than 5

## Options (3)

1. Remain in Starfleet.
2. Become an Ambassador.
3. Retire from public life.

## Option 1 of 3: Remain in Starfleet.

Button text key: `STH_hero_age.50.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"spock"* is set
  - +100 Add Experience
  - **If the following is true:**
    - Has trait **Rear Admiral**
  - **Then do:**
    - Gain trait: **Fleet Admiral**

## Option 2 of 3: Become an Ambassador.

Button text key: `STH_hero_age.50.b`

### Effects

- Small Fixed Unity Cost: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"spock"* is set
  - Change Leader Class: Official
  - Remove All Traits: **yes**
  - Gain trait: **Ambassador**
  - Gain trait: **Diplomat**
  - Gain trait: **Retired Hero**
  - Gain trait: **Fleet Admiral**
  - Gain trait: **Legendary Admiral**
  - Change Leader Portrait: CharSpock 04

## Option 3 of 3: Retire from public life.

Button text key: `STH_hero_age.50.c`

### Effects

- Medium Fixed Unity Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"spock"* is set
  - Set leader flag *"silentDeath"*
  - Set leader flag *"retirement_is_default"*
  - **Kill leader:**
    - Show Notification: **no**

### Flags set

`retirement_is_default`, `silentDeath`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`retirement_is_default`, `silentDeath`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
