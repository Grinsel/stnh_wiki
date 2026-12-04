# Update the Federation Flag

- **Type:** Event
- **ID:** `theFederation.180`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.180](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.180)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Update the Federation Flag (text key `theFederation.180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The Council has approved a number of designs for us to use should we wish to change the iconic design of the Federation Flag.

## Options (8)

1. United Earth Flag.
2. Discovery Era Flag.
3. UFP Banner.
4. UFP Emblem.
5. TNG Era Flag.
6. Late TNG Era Flag.
7. 32nd Century Flag.
8. Back.

## Option 1 of 8: United Earth Flag.

Button text key: `theFederation.180.a`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: UnitedEarth.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 2 of 8: Discovery Era Flag.

Button text key: `theFederation.180.b`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation1.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 3 of 8: UFP Banner.

Button text key: `theFederation.180.c`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation2.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 4 of 8: UFP Emblem.

Button text key: `theFederation.180.d`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation3.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 5 of 8: TNG Era Flag.

Button text key: `theFederation.180.e`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation4.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 6 of 8: Late TNG Era Flag.

Button text key: `theFederation.180.f`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation5.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 7 of 8: 32nd Century Flag.

Button text key: `theFederation.180.g`

### Effects

- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Federation6.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - customcolor579
    - null
    - null

## Option 8 of 8: Back.

Button text key: `theFederation.171.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (1)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 7 "Change the Federation Flag."

## Triggers (1)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 8

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [Update the Federation Flag](https://www.stnewhorizons.org/ai/events/theFederation.180.md) (`theFederation.180`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
