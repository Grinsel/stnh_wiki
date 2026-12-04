# Fun will now commence

- **Type:** Event
- **ID:** `STH_hero_age.22`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.22](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** Fun will now commence (text key `STH_hero_age.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_seven_of_nine_02` ([image](https://www.stnewhorizons.org/pictures/seven_of_nine_02.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Since being liberated from the Borg, the ex-drone, known now as simply 'Seven' has continued to demonstrate her exceptional skills and the admiralty believes the time has come to promote her to the command track.

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"sevenofnine"* is set
  - Has Total Skill: at least 5
  - Leader Class: Scientist

## Options (2)

1. Remain in the sciences.
2. Transfer to command.

## Option 1 of 2: Remain in the sciences.

Button text key: `STH_hero_age.21.b`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sevenofnine"* is set
  - Change Leader Portrait: CharSevenofNine
  - +150 Add Experience

## Option 2 of 2: Transfer to command.

Button text key: `STH_hero_age.21.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sevenofnine"* is set
  - Change Leader Class: Commander
  - Remove All Traits: **yes**
  - Gain trait: **Ex-Borg**
  - Gain trait: **Hero**
  - Gain trait: **Wizkid**
  - +100 Add Experience
  - Change Leader Portrait: CharSevenofNine

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
