# Proposed Neutral Zone

- **Type:** Event
- **ID:** `theFederation.154`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.154](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Proposed Neutral Zone (text key `theFederation.154.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Relations with the \[From.GetName\] have been strained recently. As such, \[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] has proposed the establishment of a Neutral Zone along the shared border, lasting for a period of 100 years.

Note: Systems along the border of both the \[Root.GetName\] and the \[From.GetName\] will be temporarily ceded to establish the Neutral Zone.

## Options (2)

1. Accept the proposal.
2. Reject the proposal.

## Option 1 of 2: Accept the proposal.

Button text key: `theFederation.154.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.162](https://www.stnewhorizons.org/ai/events/theFederation.162.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]

### Triggers events

- [`theFederation.162`](https://www.stnewhorizons.org/ai/events/theFederation.162.md)

## Option 2 of 2: Reject the proposal.

Button text key: `theFederation.154.b`

### Shows if

The option is only shown if:

- **Not:** Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.156](https://www.stnewhorizons.org/ai/events/theFederation.156.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/theFederation.156.md) (`theFederation.156`)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`) - via option 3 "100 years.", option 6 "100 years."

## Triggers (2)

Events this event fires:

- [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/theFederation.156.md) (`theFederation.156`) - from option 2
- [`theFederation.162`](https://www.stnewhorizons.org/ai/events/theFederation.162.md) - from option 1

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
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.154.md) (`theFederation.154`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
