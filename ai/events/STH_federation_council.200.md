# The First Federation Starbase

- **Type:** Event
- **ID:** `STH_federation_council.200`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.200](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** The First Federation Starbase (text key `STH_federation_council.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase_one` ([image](https://www.stnewhorizons.org/pictures/starbase_one.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

With the Federation Council in place, the council sets about the business of bringing the founding worlds together as one organisation.

The construction of a new Starbase, simply called Starbase 1 on the site of one of the oldest starbases in our home system seems both logical and symbolic.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Neptune
  - Remember this as target *"sol_neptune_sb1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_council_country"* is set
  - Remember this globally as target *"federation_council_country"*

## Options (1)

1. The Federation starts here.

## Option 1 of 1: The Federation starts here.

Button text key: `STH_federation_council.200.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_council_formed"* is set
  - **If the following is true:**
    - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets_tng"* is set
  - **Then do:**
    - **Create a new fleet:**
      - Name: Starbase One
      - **Settings:**
        - Spawn Debris: **no**
      - **Effect:**
        - Transfer ownership to: Target "federation council country"
        - **Create a new ship:**
          - Name: Starbase One
          - Design: Starbase 1
        - **Set Location:**
          - **Target:** event_target:sol_neptune_sb1
          - +20 Distance
          - Angle:
        - Remember this as target *"federation_starbase_one"*
        - Set fleet flag *"federation_starbase_one"*
        - **Target "federation council country":**
          - Set Custom Capital Location: Event Target:Federation Starbase One
    - **Otherwise:**
      - **Create a new fleet:**
        - Name: Starbase One
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "federation council country"
          - **Create a new ship:**
            - Name: Starbase One
            - Design: Starbase 1
          - **Set Location:**
            - **Target:** root.capital_scope
            - +20 Distance
            - Angle:
          - Remember this as target *"federation_starbase_one"*
          - Set fleet flag *"federation_starbase_one"*
          - **Target "federation council country":**
            - Set Custom Capital Location: Event Target:Federation Starbase One

### Flags set

`federation_starbase_one`

## Triggered By (1)

Events that fire this event:

- [Federation Council Formed](https://www.stnewhorizons.org/ai/events/STH_federation_council.100.md) (`STH_federation_council.100`) - via option 4 "Form the Council."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 21.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)
- depth 19: [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`)
- depth 20: [Federation Council Formed](https://www.stnewhorizons.org/ai/events/STH_federation_council.100.md) (`STH_federation_council.100`)
- depth 21: [The First Federation Starbase](https://www.stnewhorizons.org/ai/events/STH_federation_council.200.md) (`STH_federation_council.200`) <- **this event**

## Flags set by this event

`federation_starbase_one`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
