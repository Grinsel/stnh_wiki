# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.2`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.2](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

Our observation post orbiting the planet Kaminar have picked up a transmission from the planets surface. It appears the local species are trying to reach out to us. Our tactical reports inform us that the long standing conflict between the technologically more advanced Ba'ul and the seemingly gentle Kelpiens has increased in intensity and frequency over the last few weeks.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminarPlanet"*

## Options (2)

1. Answer the hail.
2. We have no time for this.

## Option 1 of 2: Answer the hail.

Button text key: `STH_kelpien_flavour.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_kelpien_flavour.3](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) after 5 days
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Kaminar Civil War Ongoing
    - Remove planet flag *"kaminar_civil_war_ongoing"*
    - Set Carrier Flag: Kaminar Civil War Accepted

### Triggers events

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`)

## Option 2 of 2: We have no time for this.

Button text key: `STH_kelpien_flavour.2.b`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Civil War Ongoing
  - Remove planet flag *"kaminar_civil_war_ongoing"*
  - Set Carrier Flag: Kaminar Civil War Rejected

## Triggered By (2)

Events that fire this event:

- [`STH_kelpien_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.1.md) - via its own effects (not a specific option)
- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 13 "Investigate civil war..."

## Triggers (1)

Events this event fires:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 13: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
