# \[From.GetName\] Mediation

- **Type:** Event
- **ID:** `theFederation.124`
- **Listed in:** [Events > theFederation](groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.124](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[From.GetName\] Mediation (text key `theFederation.124.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The \[From.GetName\] has formally offered to help us resolve our dispute with \[FromFrom.GetName\], lending the full weight of the \[From.GetName\] Diplomatic Corps behind the initiative.

The \[FromFrom.GetName\] have already signalled their willingness to engage in the process.

## Options (2)

1. Accept mediation.
2. Reject.

## Option 1 of 2: Accept mediation.

Button text key: `theFederation.124.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.126](theFederation.126.md) after 7 days
  - **The source's source:**
    - Trigger event [theFederation.133](theFederation.133.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [\[From.GetName\] - \[FromFrom.GetName\] Mediation](theFederation.126.md) (`theFederation.126`)
- [\[From.GetName\] Mediation](theFederation.133.md) (`theFederation.133`)

## Option 2 of 2: Reject.

Button text key: `theFederation.124.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.127](theFederation.127.md) after 7 days
  - **The source's source:**
    - Trigger event [theFederation.128](theFederation.128.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [\[From.GetName\] - \[FromFrom.GetName\] Mediation](theFederation.127.md) (`theFederation.127`)
- [\[From.GetName\] Mediation](theFederation.128.md) (`theFederation.128`)

## Triggered By (1)

Events that fire this event:

- [\[From.GetName\] Mediation](theFederation.123.md) (`theFederation.123`) - via option 1 "Accept mediation."

## Triggers (4)

Events this event fires:

- [\[From.GetName\] - \[FromFrom.GetName\] Mediation](theFederation.126.md) (`theFederation.126`) - from option 1
- [\[From.GetName\] - \[FromFrom.GetName\] Mediation](theFederation.127.md) (`theFederation.127`) - from option 2
- [\[From.GetName\] Mediation](theFederation.128.md) (`theFederation.128`) - from option 2
- [\[From.GetName\] Mediation](theFederation.133.md) (`theFederation.133`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](STH_tng.6.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](STH_tng.6.md)
- depth 1: [`STH_tng.1`](STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](theFederation.120.md) (`theFederation.120`)
- depth 12: [\[Root.GetSpecialCountryAdjective\] Council](theFederation.121.md) (`theFederation.121`)
- depth 13: [\[Root.GetSpecialCountryAdjective\] Council](theFederation.122.md) (`theFederation.122`)
- depth 14: [\[From.GetName\] Mediation](theFederation.123.md) (`theFederation.123`)
- depth 15: [\[From.GetName\] Mediation](theFederation.124.md) (`theFederation.124`) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
