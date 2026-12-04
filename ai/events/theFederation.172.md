# Proposed Neutral Zone Extension

- **Type:** Event
- **ID:** `theFederation.172`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.172](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.172)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Proposed Neutral Zone Extension (text key `theFederation.172.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The \[From.GetName\] has proposed a 5 year extension to the terms of the treaty establishing the \[FromFrom.GetName\].

Note: Systems settled along the border of both the \[Root.GetName\] and the \[From.GetName\] since the original treaty signing will be temporarily ceded to establish the Neutral Zone.

## Options (2)

1. Accept the proposal.
2. Reject the proposal.

## Option 1 of 2: Accept the proposal.

Button text key: `theFederation.172.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"neutralZoneFor:@Root"* is set
      - Country flag *"neutralZoneFor:@Root.From"* is set
    - Set variable *"neutralZoneDurationYears"* = 5
  - **For every country:**
    - **Where:**
      - Is a normal country
      - Has communications with The root scope
      - Has communications with The root scope -> The source
    - Trigger event [theFederation.175](https://www.stnewhorizons.org/ai/events/theFederation.175.md)
  - Create Neutral Zone: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]

### Triggers events

- [\[FromFromFrom.GetName\] Renewed](https://www.stnewhorizons.org/ai/events/theFederation.175.md) (`theFederation.175`)

## Option 2 of 2: Reject the proposal.

Button text key: `theFederation.172.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.176](https://www.stnewhorizons.org/ai/events/theFederation.176.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [\[FromFrom.GetName\] Renewal Rejected](https://www.stnewhorizons.org/ai/events/theFederation.176.md) (`theFederation.176`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`) - via option 1 "Renew 5 years."

## Triggers (2)

Events this event fires:

- [\[FromFromFrom.GetName\] Renewed](https://www.stnewhorizons.org/ai/events/theFederation.175.md) (`theFederation.175`) - from option 1
- [\[FromFrom.GetName\] Renewal Rejected](https://www.stnewhorizons.org/ai/events/theFederation.176.md) (`theFederation.176`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`)
- depth 12: [Proposed Neutral Zone Extension](https://www.stnewhorizons.org/ai/events/theFederation.172.md) (`theFederation.172`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
