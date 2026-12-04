# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.5`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.5](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

We have been asked for aid by both sides in this conflict, it is clear that the Kelpiens are at a disadvantage, but outnumber the Ba'ul significantly, any victory without our assistance will be extremely devastating to both sides. We must pick wisely as our decision will change the balance of the planet Kaminar.

## Options (3)

1. The Kelpiens.
2. The Ba'ul.
3. This is not our fight.

## Option 1 of 3: The Kelpiens.

Button text key: `STH_kelpien_flavour.5.a`

### Effects

- Set country flag *"kaminar_civil_war_kelpien"*
- ***Behind the scenes:***
  - Trigger event [STH_kelpien_flavour.6](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.6.md) after 15 days (random delay up to 10 days)

### Triggers events

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.6.md) (`STH_kelpien_flavour.6`)

### Flags set

`kaminar_civil_war_kelpien`

## Option 2 of 3: The Ba'ul.

Button text key: `STH_kelpien_flavour.5.b`

### Effects

- Set country flag *"kaminar_civil_war_baul"*
- ***Behind the scenes:***
  - Trigger event [STH_kelpien_flavour.50](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) after 15 days (random delay up to 10 days)

### Triggers events

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`)

### Flags set

`kaminar_civil_war_baul`

## Option 3 of 3: This is not our fight.

Button text key: `STH_kelpien_flavour.5.c`

### Effects

- Set country flag *"kaminar_civil_war_none"*

### Flags set

`kaminar_civil_war_none`

## Triggered By (1)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`) - via option 5 "A choice must be made."

## Triggers (2)

Events this event fires:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.6.md) (`STH_kelpien_flavour.6`) - from option 1
- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 16: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`) <- **this event**

## Flags set by this event

`kaminar_civil_war_baul`, `kaminar_civil_war_kelpien`, `kaminar_civil_war_none`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
