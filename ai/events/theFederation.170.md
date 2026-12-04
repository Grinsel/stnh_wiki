# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.170`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.170](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.170)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Neutral Zone treaties are written with specific duration limits in place, but if both parties are in agreement there may be opportunities to extend the lifespan of the treaty.

Additionally, new border locations can be included in the treaty to remove tensions along borders that were created after the initial treaty signing.

Note: Systems settled along the border of both the \[Root.GetName\] and the selected government since the initial treaty signing will be temporarily ceded to reinforce the Neutral Zone.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Neutral Zone**
    - Country flag *"neutralZoneFor:@Root"* is set
  - Remember this as target *"neutralZone1"*
- **If the following is true:**
  - Target "neutralZone1" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country type is **Neutral Zone**
      - Country flag *"neutralZoneFor:@Root"* is set
      - **Not:** Is the same as Target "neutralZone1"
    - Remember this as target *"neutralZone2"*
- **If the following is true:**
  - Target "neutralZone2" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country type is **Neutral Zone**
      - Country flag *"neutralZoneFor:@Root"* is set
      - **None of these:**
        - Is the same as Target "neutralZone1"
        - Is the same as Target "neutralZone2"
    - Remember this as target *"neutralZone3"*

## Options (5)

1. Renew \[neutralZone1.GetName\].
2. Renew \[neutralZone2.GetName\].
3. Renew \[neutralZone3.GetName\].
4. Request a revised list.
5. Back.

## Option 1 of 5: Renew \[neutralZone1.GetName\].

Button text key: `theFederation.170.a`

### Requires

The option can only be picked if:

- Target "neutralZone1" exists

### Shows if

The option is only shown if:

- Target "neutralZone1" exists

### Effects

- Trigger event [theFederation.171](https://www.stnewhorizons.org/ai/events/theFederation.171.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`)

## Option 2 of 5: Renew \[neutralZone2.GetName\].

Button text key: `theFederation.170.b`

### Requires

The option can only be picked if:

- Target "neutralZone2" exists

### Shows if

The option is only shown if:

- Target "neutralZone2" exists

### Effects

- Trigger event [theFederation.171](https://www.stnewhorizons.org/ai/events/theFederation.171.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`)

## Option 3 of 5: Renew \[neutralZone3.GetName\].

Button text key: `theFederation.170.c`

### Requires

The option can only be picked if:

- Target "neutralZone3" exists

### Shows if

The option is only shown if:

- Target "neutralZone3" exists

### Effects

- Trigger event [theFederation.171](https://www.stnewhorizons.org/ai/events/theFederation.171.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`)

## Option 4 of 5: Request a revised list.

Button text key: `theFederation.170.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.170](https://www.stnewhorizons.org/ai/events/theFederation.170.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`)

## Option 5 of 5: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (4)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 9 "Renew a Neutral Zone."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 8 "Renew a Neutral Zone."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - via option 4 "Request a revised list."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) - from option 4
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.171.md) (`theFederation.171`) - from option 1, option 2, option 3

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.170.md) (`theFederation.170`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
