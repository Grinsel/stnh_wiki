# Ezri Dax takes command

- **Type:** Event
- **ID:** `STH_hero_age.21`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.21](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** Ezri Dax takes command (text key `STH_hero_age.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_dax_9` ([image](https://www.stnewhorizons.org/pictures/leader_dax_9.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Following her joining with the Dax symbiont over 10 years ago, Ezri Dax has undergone a real transformation, both host Ezri and Dax have grown in confidence together and may see a future outside of the science division. A recent opportunity to take command has left Dax wondering if a transfer to the command division is in order.

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **Any one of:**
  - **For any owned leader where:**
    - Leader flag *"ezridax"* is set
    - Has Total Skill: at least 4
  - Global flag *"ezridax_overide"* is set

## Options (2)

1. Transfer to command.
2. Remain in the sciences.

## Option 1 of 2: Transfer to command.

Button text key: `STH_hero_age.21.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"ezridax"* is set
  - Change Leader Class: Commander
  - Remove All Traits: **yes**
  - Gain trait: **Meticulous**
  - Gain trait: **Hero**
  - Gain trait: **Dax Symbiont**
  - Gain trait: **Joined Trill**

## Option 2 of 2: Remain in the sciences.

Button text key: `STH_hero_age.21.b`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"ezridax"* is set
  - +350 Add Experience

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.509.md) (`STH_shipyards.509`) - via option 1 "Understood."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)
- depth 8: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.509.md) (`STH_shipyards.509`)
- depth 9: [Ezri Dax takes command](https://www.stnewhorizons.org/ai/events/STH_hero_age.21.md) (`STH_hero_age.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
