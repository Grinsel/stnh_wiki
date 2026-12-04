# A new ship has been commissioned

- **Type:** Event
- **ID:** `STH_shipyards.509`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.509](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.509)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** A new ship has been commissioned (text key `STH_hero_ship_design.generic.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starfleetTNG` ([image](https://www.stnewhorizons.org/pictures/starfleetTNG+Era.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

Once in a while a ship leaves drydock ready to weave its destiny amongst the stars. Such a ship has now been commissioned and is ready to make history; a new legend has begun...

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - Spawn Legend Te Aventine: **yes**
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - Spawn Legend Css Aventine: **yes**
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"terra_prime"* is set
  - **None of these:**
    - Country flag *"confederacy_of_earth"* is set
    - Country flag *"terran_empire"* is set
- **Then do:**
  - Spawn Legend Aventine: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"aventine_complete"*
- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"ezridax"* is set
    - Leader Class: Scientist
- **Then do:**
  - Set global flag *"ezridax_overide"*
  - Trigger event [STH_hero_age.21](https://www.stnewhorizons.org/ai/events/STH_hero_age.21.md) after 5 days

### Triggers events

- [Ezri Dax takes command](https://www.stnewhorizons.org/ai/events/STH_hero_age.21.md) (`STH_hero_age.21`)

### Flags set

`aventine_complete`, `ezridax_overide`

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`) - via option 4 "USS Aventine NCC-82602."

## Triggers (1)

Events this event fires:

- [Ezri Dax takes command](https://www.stnewhorizons.org/ai/events/STH_hero_age.21.md) (`STH_hero_age.21`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)
- depth 8: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.509.md) (`STH_shipyards.509`) <- **this event**

## Flags set by this event

`aventine_complete`, `ezridax_overide`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
