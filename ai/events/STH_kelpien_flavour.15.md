# The Vahar'ai

- **Type:** Event
- **ID:** `STH_kelpien_flavour.15`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.15](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Vahar'ai (text key `STH_kelpien_flavour.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

We have received an urgent message from the Kelpien Tribes, the Ba'ul have modified a broadcast signal using alien technology which has triggered the Vahar'ai in all Kelpiens on Kaminar. However it looks like the signal has been modified to an intensity which will kill the vast majority of the Kelpien species. This could be a decisive blow in the war and hand victory to the Ba'ul. Should we intervene?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminarPlanet"*

## Options (3)

1. Send in a specialist science team.
2. Send the Kelpiens some additional research.
3. The Kelpiens must fend for themselves.

## Option 1 of 3: Send in a specialist science team.

Button text key: `STH_kelpien_flavour.15.a`

### Effects

- Set country flag *"kaminar_civil_war_scientist"*
- **Enable special project:**
  - Name: The Vahar'ai
  - Location: Event Target:KaminarPlanet

### Flags set

`kaminar_civil_war_scientist`

## Option 2 of 3: Send the Kelpiens some additional research.

Button text key: `STH_kelpien_flavour.15.b`

### Effects

- Set country flag *"kaminar_civil_war_aid"*
- **The owner:**
  - Gain Society Research -300
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_kelpien_flavour.17](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.17.md) after 10 days
    - **20:**
      - Trigger event [STH_kelpien_flavour.16](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.16.md) after 10 days
    - **20:**
      - Trigger event [STH_kelpien_flavour.18](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.18.md) after 10 days
    - **10:**
      - Trigger event [STH_kelpien_flavour.100](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.16`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.16.md)
- [`STH_kelpien_flavour.17`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.17.md)
- [`STH_kelpien_flavour.18`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.18.md)
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`)

### Flags set

`kaminar_civil_war_aid`

## Option 3 of 3: The Kelpiens must fend for themselves.

Button text key: `STH_kelpien_flavour.15.c`

### Effects

- Set country flag *"kaminar_civil_war_no_aid"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_kelpien_flavour.18](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.18.md) after 10 days
    - **30:**
      - Trigger event [STH_kelpien_flavour.100](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) after 10 days

### Triggers events

- [`STH_kelpien_flavour.18`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.18.md)
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.100.md) (`STH_kelpien_flavour.100`)

### Flags set

`kaminar_civil_war_no_aid`

## Triggered By (5)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.6.md) (`STH_kelpien_flavour.6`) - via option 4 "We will send them money.", option 5 "We will not aid them right now."
- [`STH_kelpien_flavour.7`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.7.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.8`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.8.md) - via its own effects (not a specific option)
- [`STH_kelpien_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.9.md) - via its own effects (not a specific option)
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`) - via option 4 "A tactical strike from orbit."

## Triggers (4)

Events this event fires:

- [`STH_kelpien_flavour.16`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.16.md) - from option 2
- [`STH_kelpien_flavour.17`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.17.md) - from option 2
- [`STH_kelpien_flavour.18`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.18.md) - from option 2, option 3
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
- depth 18: [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`) <- **this event**

## Flags set by this event

`kaminar_civil_war_aid`, `kaminar_civil_war_no_aid`, `kaminar_civil_war_scientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
