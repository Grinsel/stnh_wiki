# Honoured Warrior

- **Type:** Event
- **ID:** `STH_hero_mechanics.16`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.16](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Honoured Warrior (text key `STH_hero_mechanics.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonTMPEra` ([image](https://www.stnewhorizons.org/pictures/klingonTMPEra.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

One of our honoured soldiers who has answered the call of the warrior over many years has the chance to serve the Empire in new ways. \[hero_retire_kdf.GetName\] has defeated all enemies in their way over many years now and new challenges await them within the Empire.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"leader_retirement_cooldown"* is set
- Country flag *"klingon_empire"* is set
- **For any owned leader where:**
  - Leader flag *"korLeader"* is set
  - Has Total Skill: at least 4
  - **Not:** Has trait **Career Leader**
  - **Not:** Leader flag *"career_decision_complete"* is set
  - Leader Age: at least 75

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"korLeader"* is set
  - Set leader flag *"career_decision_complete"*
  - **Set Timed Leader Flag:**
    - Flag: Considering Retirement
    - `days = 10`
  - **Set Timed Leader Flag:**
    - Flag: Kor Considering Retirement
    - `days = 10`
  - Remember this as target *"hero_retire_kdf"*

## Options (4)

1. Make them a Dahar Master.
2. A role as a Governor awaits.
3. They should teach our new warriors.
4. Take no action.

## Option 1 of 4: Make them a Dahar Master.

Button text key: `STH_hero_mechanics.16.a`

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kor_considering_retirement"* is set
  - +400 Add Experience
  - Gain trait: **Order of Kahless**
  - Gain trait: **Fleet Admiral**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`leader_retirement_cooldown`

## Option 2 of 4: A role as a Governor awaits.

Button text key: `STH_hero_mechanics.16.b`

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kor_considering_retirement"* is set
  - Remove All Traits: **yes**
  - Change Leader Class: Official
  - Gain trait: **Wall Builder**
  - Gain trait: **Resilient**
  - Gain trait: **Order of Kahless**

### Flags set

`leader_retirement_cooldown`

## Option 3 of 4: They should teach our new warriors.

Button text key: `STH_hero_mechanics.16.c`

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kor_considering_retirement"* is set
  - **Kill leader:**
    - Show Notification: **no**
- Apply modifier **"Hero Teaching at the Academy"** for 2000 days

### Flags set

`leader_retirement_cooldown`

## Option 4 of 4: Take no action.

Button text key: `STH_hero_mechanics.16.d`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kor_considering_retirement"* is set
  - +100 Add Experience
  - Gain trait: **Career Leader**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`career_decision_complete`, `considering_retirement`, `kor_considering_retirement`, `leader_retirement_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
