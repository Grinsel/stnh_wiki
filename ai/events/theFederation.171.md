# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.171`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.171](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.171)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.171.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The treaty establishing the \[From.GetName\] has \[From.neutralZoneDurationYears\] years remaining before it expires.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **The source:**
      - Country flag *"neutralZoneFor:@Prev"* is set
    - **Not:** Is the same as Root
  - Remember this as target *"neutralZoneOtherCountry"*

## Options (4)

1. Renew 5 years.
2. Renew 25 years.
3. Renew 50 years.
4. Back.

## Option 1 of 4: Renew 5 years.

Button text key: `theFederation.171.a`

### Effects

- **Target "neutralZoneOtherCountry":**
  - Trigger event [theFederation.172](https://www.stnewhorizons.org/ai/events/theFederation.172.md) after 7 days

### Triggers events

- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.172.md) (`theFederation.172`)

## Option 2 of 4: Renew 25 years.

Button text key: `theFederation.171.b`

### Effects

- **Target "neutralZoneOtherCountry":**
  - Trigger event [theFederation.173](https://www.stnewhorizons.org/ai/events/theFederation.173.md) after 7 days

### Triggers events

- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.173.md) (`theFederation.173`)

## Option 3 of 4: Renew 50 years.

Button text key: `theFederation.171.c`

### Effects

- **Target "neutralZoneOtherCountry":**
  - Trigger event [theFederation.174](https://www.stnewhorizons.org/ai/events/theFederation.174.md) after 7 days

### Triggers events

- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.174.md) (`theFederation.174`)

## Option 4 of 4: Back.

Button text key: `theFederation.171.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.170](https://www.stnewhorizons.org/ai/events/theFederation.170.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - via option 1 "Renew \[neutralZone1.GetName\].", option 2 "Renew \[neutralZone2.GetName\].", option 3 "Renew \[neutralZone3.GetName\]."

## Triggers (4)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - from option 4
- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.172.md) (`theFederation.172`) - from option 1
- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.173.md) (`theFederation.173`) - from option 2
- [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.174.md) (`theFederation.174`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
