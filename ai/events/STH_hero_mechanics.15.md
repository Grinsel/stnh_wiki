# Time for our Doctor to decide

- **Type:** Event
- **ID:** `STH_hero_mechanics.15`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.15](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Time for our Doctor to decide (text key `STH_hero_mechanics.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_IME1` ([image](https://www.stnewhorizons.org/pictures/IME1.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

After treating many patients from many different species, \[doctor_retire.GetName\] has the opportunity to look at what they want to do in the future. What choice should they make?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"leader_retirement_cooldown"* is set
- Country flag *"united_federation_of_planets"* is set
- **For any owned leader where:**
  - Leader flag *"drmccoy"* is set
  - Has Total Skill: at least 6
  - **None of these:**
    - Has trait **Career Leader**
    - Leader flag *"career_decision_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"drmccoy"* is set
  - Set leader flag *"career_decision_complete"*
  - **Set Timed Leader Flag:**
    - Flag: Considering Retirement
    - `days = 10`
  - **Set Timed Leader Flag:**
    - Flag: Bones Considering Retirement
    - `days = 10`
  - Remember this as target *"doctor_retire"*

## Options (3)

1. Remain in the Command Chair.
2. Become a Governor.
3. Become a Teacher.

## Option 1 of 3: Remain in the Command Chair.

Button text key: `STH_hero_mechanics.11.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bones_considering_retirement"* is set
  - +100 Add Experience
  - Gain trait: **Career Leader**
  - Set leader flag *"career_decision_complete"*

### Flags set

`career_decision_complete`

## Option 2 of 3: Become a Governor.

Button text key: `STH_hero_mechanics.11.d`

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"drmccoy"* is set
  - Remove All Traits: **yes**
  - Change Leader Class: Official
  - Gain trait: **Retired Fleet Officer**
  - Gain trait: **Retired Hero**
  - Gain trait: **Chief Medical Officer**
  - Change Leader Portrait: Dr Bones (Old)

### Flags set

`leader_retirement_cooldown`

## Option 3 of 3: Become a Teacher.

Button text key: `STH_hero_mechanics.11.e`

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bones_considering_retirement"* is set
  - **Kill leader:**
    - Show Notification: **no**
  - Change Leader Portrait: Dr Bones (Old)
- Apply modifier **"McCoy joins Starfleet Medical"** for 3600 days

### Flags set

`leader_retirement_cooldown`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`bones_considering_retirement`, `career_decision_complete`, `considering_retirement`, `leader_retirement_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
