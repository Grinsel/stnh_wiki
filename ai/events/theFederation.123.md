# \[From.GetName\] Mediation

- **Type:** Event
- **ID:** `theFederation.123`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.123](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[From.GetName\] Mediation (text key `theFederation.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The \[From.GetName\] has formally offered to help us resolve our dispute with \[FromFrom.GetName\], lending the full weight of the \[From.GetName\] Diplomatic Corps behind the initiative.

## Options (2)

1. Accept mediation.
2. Reject.

## Option 1 of 2: Accept mediation.

Button text key: `theFederation.123.a`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [theFederation.124](https://www.stnewhorizons.org/ai/events/theFederation.124.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.124.md) (`theFederation.124`)

## Option 2 of 2: Reject.

Button text key: `theFederation.123.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.125](https://www.stnewhorizons.org/ai/events/theFederation.125.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [\[From.GetName\] - \[FromFrom.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.125.md) (`theFederation.125`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`) - via option 1 "Approve the proposals."

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.124.md) (`theFederation.124`) - from option 1
- [\[From.GetName\] - \[FromFrom.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.125.md) (`theFederation.125`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`)
- depth 12: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)
- depth 13: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`)
- depth 14: [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.123.md) (`theFederation.123`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
