# Time for jonathan Archer to decide what's next

- **Type:** Event
- **ID:** `STH_hero_mechanics.10`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.10](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Time for jonathan Archer to decide what's next (text key `STH_hero_mechanics.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nx01` ([image](https://www.stnewhorizons.org/pictures/nx01.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

After years of serving United Earth, there are many calls for Jonathan Archer to help \[Root.Owner.GetName\] in a new manner. The world of politics awaits and many would love to see Starfleet's hero take a leading role in governing and helping decide the future.

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **None of these:**
  - Country flag *"leader_retirement_cooldown"* is set
  - Country flag *"archer_retirement_decided"* is set
- **For any owned leader where:**
  - Leader flag *"jonathanArcher"* is set
  - **None of these:**
    - Has trait **Career Leader**
    - Has trait **Fleet Admiral**
  - Leader Age: at least 70

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jonathanArcher"* is set
  - Remember this as target *"jonathanArcher_retire"*
  - **Set Timed Leader Flag:**
    - Flag: Considering Retirement
    - `days = 10`
  - **Set Timed Leader Flag:**
    - Flag: Archer Considering Retirement
    - `days = 10`

## Options (3)

1. Archer's place is on the bridge.
2. Promote Archer to Fleet Admiral.
3. Become a Governor.

## Option 1 of 3: Archer's place is on the bridge.

Button text key: `STH_hero_mechanics.10.a`

### Effects

- Set country flag *"leader_retirement_cooldown"* (1000 days)
- Set country flag *"archer_retirement_decided"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"archer_considering_retirement"* is set
  - +200 Add Experience
  - Gain trait: **Career Leader**

### Flags set

`archer_retirement_decided`, `leader_retirement_cooldown`

## Option 2 of 3: Promote Archer to Fleet Admiral.

Button text key: `STH_hero_mechanics.10.b`

### Effects

- Gain Unity -150
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- Set country flag *"archer_retirement_decided"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jonathanArcher"* is set
  - +500 Add Experience
  - Gain trait: **Fleet Admiral**

### Flags set

`archer_retirement_decided`, `leader_retirement_cooldown`

## Option 3 of 3: Become a Governor.

Button text key: `STH_hero_mechanics.10.c`

### Effects

- Gain Unity -150
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- Set country flag *"archer_retirement_decided"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jonathanArcher"* is set
  - Remove All Traits: **yes**
  - Change Leader Class: Official
  - Gain trait: **Retired Fleet Officer**
  - Gain trait: **Retired Hero**
  - Gain trait: **Righteous**

### Flags set

`archer_retirement_decided`, `leader_retirement_cooldown`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`
- `on_five_year_pulse_country`

## Flags set by this event

`archer_considering_retirement`, `archer_retirement_decided`, `considering_retirement`, `leader_retirement_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
