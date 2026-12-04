# Decision to be made for \[hero_retire.GetName\]

- **Type:** Event
- **ID:** `STH_hero_mechanics.14`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.14](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Decision to be made for \[hero_retire.GetName\] (text key `STH_hero_mechanics.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_legacy` ([image](https://www.stnewhorizons.org/pictures/enterprise_legacy.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

After a long and impressive career in service of \[Root.Owner.GetName\], \[hero_retire.GetName\]'s thoughts turn to \[hero_retire.GetHerHis\] future. Even though others may advise to never leave the bridge of your ship. Sometimes other opportunities to serve present themselves.

Some leaders are suited to being Ambassadors, governors or serving as Fleet Admirals. Alternatively returning to the Academy as a lecturer maybe the right decision.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"leader_retirement_cooldown"* is set
- **For any owned leader where:**
  - Leader flag *"christopherPike"* is set
  - Has Total Skill: at least 5
  - **None of these:**
    - Has trait **Career Leader**
    - Leader flag *"career_decision_complete"* is set
  - Leader Age: at least 60

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"christopherPike"* is set
  - Set leader flag *"career_decision_complete"*
  - **Set Timed Leader Flag:**
    - Flag: Considering Retirement
    - `days = 10`
  - **Set Timed Leader Flag:**
    - Flag: Pike Considering Retirement
    - `days = 10`
  - Remember this as target *"hero_retire"*

## Options (4)

1. Remain in the Command Chair.
2. Promote to Fleet Admiral.
3. Become a desk based Admiral.
4. Become a Teacher.

## Option 1 of 4: Remain in the Command Chair.

Button text key: `STH_hero_mechanics.11.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"pike_considering_retirement"* is set
  - +100 Add Experience
  - Gain trait: **Career Leader**
  - Change Leader Portrait: Pike (Old)

## Option 2 of 4: Promote to Fleet Admiral.

Button text key: `STH_hero_mechanics.11.b`

**Tooltip:** *The Fleet Admiral trait is a unique trait for high ranking Admirals granting them perks to better manage the our fleets.* (key `STH_hero_mechanics.11.tooltip`)

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"pike_considering_retirement"* is set
  - +500 Add Experience
  - Gain trait: **Fleet Admiral**
  - Change Leader Portrait: Pike (Old)

### Flags set

`leader_retirement_cooldown`

## Option 3 of 4: Become a desk based Admiral.

Button text key: `STH_hero_mechanics.11.f`

### Effects

- Gain Unity -150
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"pike_considering_retirement"* is set
  - Remove All Traits: **yes**
  - Change Leader Class: Official
  - Gain trait: **Retired Fleet Officer**
  - Gain trait: **Retired Hero**
  - Gain trait: **Fleet Admiral**
  - Change Leader Portrait: Pike (Old)

## Option 4 of 4: Become a Teacher.

Button text key: `STH_hero_mechanics.11.e`

### Effects

- Gain Unity -150
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"pike_considering_retirement"* is set
  - **Kill leader:**
    - Show Notification: **no**
- Apply modifier **"Hero Teaching at the Academy"** for 3600 days

### Flags set

`leader_retirement_cooldown`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`career_decision_complete`, `considering_retirement`, `leader_retirement_cooldown`, `pike_considering_retirement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
