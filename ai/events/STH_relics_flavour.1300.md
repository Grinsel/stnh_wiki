# Passing Trader

- **Type:** Event
- **ID:** `STH_relics_flavour.1300`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1300](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Passing Trader (text key `STH_relics_flavour.1300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_harrymudd` ([image](https://www.stnewhorizons.org/pictures/harry_mudd.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

A humanoid trader has approached one of the trading outposts of the \[Root.GetName\] and offered us an artifact that can supposedly bend time for set period. Quite where the artifact came from or how it works is a mystery.

What should we do?

## Trigger Conditions

The event can only fire if:

- Years passed: more than 50
- Is Borg Empire: **no**
- Is Undine Empire: **no**
- Is player-controlled
- **Not:** Country flag *"has_mudd_timebracelet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"has_mudd_timebracelet"*

## Options (4)

1. A bargain, purchase it immediately.
2. Purchase it, then break it down to find out how it works!
3. A private auction could net us a hefty profit here.
4. We have better uses for latinum.

## Option 1 of 4: A bargain, purchase it immediately.

Button text key: `STH_relics_flavour.1300.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 99

### Effects

- Medium Fixed Latinum Cost: **yes**
- Add Relic: Time Crystal Device

## Option 2 of 4: Purchase it, then break it down to find out how it works!

Button text key: `STH_relics_flavour.1300.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 99

### Effects

- Medium Fixed Latinum Cost: **yes**
- **Medium Scaling Research Reward:**
  - Research Type: Society Research

## Option 3 of 4: A private auction could net us a hefty profit here.

Button text key: `STH_relics_flavour.1300.c`

### Requires

The option can only be picked if:

- **Any one of:**
  - Has **Fanatic Materialist** ethic
  - Has **Materialist** ethic
  - **Resource Stockpile Compare:**
    - Resource: Latinum
    - Value: more than 99

### Effects

- Medium Fixed Latinum Cost: **yes**
- Large Scaling Latinum Reward: **yes**

## Option 4 of 4: We have better uses for latinum.

Button text key: `STH_relics_flavour.1300.d`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`has_mudd_timebracelet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
