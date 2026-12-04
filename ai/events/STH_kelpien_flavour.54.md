# The Vahar'ai

- **Type:** Event
- **ID:** `STH_kelpien_flavour.54`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.54](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Vahar'ai (text key `STH_kelpien_flavour.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

Our contacts in the Ba'ul military have asked for urgent help, the Kelpiens have gained access to technology which will trigger the Vahar'ai. Which would evolve the Kelpiens into the predator like state the Ba'ul feared. Given the number of Kelpiens on the planet this would give them a real advantage and realise the concerns that the Ba'ul described.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminarPlanet"*

## Options (3)

1. Send in a specialist science team.
2. Send the Ba'ul some additional research.
3. The Ba'ul must fend for themselves.

## Option 1 of 3: Send in a specialist science team.

Button text key: `STH_kelpien_flavour.54.a`

### Effects

- Set country flag *"kaminar_civil_war_scientist"*
- **Enable special project:**
  - Name: The Vahar'ai
  - Location: Event Target:KaminarPlanet

### Flags set

`kaminar_civil_war_scientist`

## Option 2 of 3: Send the Ba'ul some additional research.

Button text key: `STH_kelpien_flavour.54.b`

### Effects

- Set country flag *"kaminar_civil_war_aid"*
- **The owner:**
  - Gain Society Research -300
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_kelpien_flavour.56](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.56.md) after 10 days
    - **20:**
      - Trigger event [STH_kelpien_flavour.55](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.55.md) after 10 days
    - **20:**
      - Trigger event [STH_kelpien_flavour.57](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.57.md) after 10 days
    - **10:**
      - Trigger event [STH_kelpien_flavour.100](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.55`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.55.md)
- [`STH_kelpien_flavour.56`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.56.md)
- [`STH_kelpien_flavour.57`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.57.md)
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`)

### Flags set

`kaminar_civil_war_aid`

## Option 3 of 3: The Ba'ul must fend for themselves.

Button text key: `STH_kelpien_flavour.54.c`

### Effects

- Set country flag *"kaminar_civil_war_no_aid"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_kelpien_flavour.57](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.57.md) after 10 days
    - **30:**
      - Trigger event [STH_kelpien_flavour.100](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.57`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.57.md)
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`)

### Flags set

`kaminar_civil_war_no_aid`

## Triggered By (4)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`) - via option 5 "Offer no help."
- [`STH_kelpien_flavour.51`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.51.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.52`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.52.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.53`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.53.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [`STH_kelpien_flavour.55`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.55.md) - from option 2
- [`STH_kelpien_flavour.56`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.56.md) - from option 2
- [`STH_kelpien_flavour.57`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.57.md) - from option 2, option 3
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`) - from option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`)
- depth 14: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`)
- depth 15: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`)
- depth 16: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`)
- depth 17: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`)
- depth 18: [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.54.md) (`STH_kelpien_flavour.54`) <- **this event**

## Flags set by this event

`kaminar_civil_war_aid`, `kaminar_civil_war_no_aid`, `kaminar_civil_war_scientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
