# This bridge is more like home than anywhere else

- **Type:** Event
- **ID:** `STH_hero_age.51`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.51](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** This bridge is more like home than anywhere else (text key `STH_hero_age.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_r_april` ([image](https://www.stnewhorizons.org/pictures/RobertApril.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Robert April is one of Starfleet's most decorated officers, his role on the bridge of the Enterprise and other notable Starships has become legend. Is now the time for his next career move?

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"april"* is set
  - Leader Age: at least 55
  - Has Total Skill: at least 4

## Options (3)

1. Remain on the Bridge.
2. Move to the Admiralty governors board.
3. Retire from public life.

## Option 1 of 3: Remain on the Bridge.

Button text key: `STH_hero_age.51.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"april"* is set
  - +350 Add Experience
  - **If the following is true:**
    - Has trait **Rear Admiral**
  - **Then do:**
    - Gain trait: **Fleet Admiral**

## Option 2 of 3: Move to the Admiralty governors board.

Button text key: `STH_hero_age.51.b`

### Effects

- Small Fixed Unity Cost: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"april"* is set
  - Change Leader Class: Official
  - Remove All Traits: **yes**
  - Gain trait: **Legendary Admiral**
  - Gain trait: **Diplomat**
  - Gain trait: **Retired Hero**
  - Gain trait: **Fleet Admiral**
  - Gain trait: **Legendary Admiral**
  - Change Leader Portrait: Robert April (Old)

## Option 3 of 3: Retire from public life.

Button text key: `STH_hero_age.51.c`

### Effects

- Medium Fixed Unity Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"april"* is set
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
