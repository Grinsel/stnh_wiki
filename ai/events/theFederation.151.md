# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.151`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.151](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.151.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Relations with the \[From.GetName\] have been strained recently, and the establishment of a Neutral Zone would go a long way to de-escalate the situation.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is presented with a number of options for the duration of the proposed Neutral Zone to present \[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] with.

## Description variant 2 of 2

Tensions with the Romulan Empire reached dangerous levels during the Tomed Incident with fleets actively becoming hostile. The Signing of the Treaty of Algeron forces a peaceful state between the two major powers via the creation of a Neutral Zone.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is presented with a number of options for the duration of the proposed Neutral Zone to present the Romulan Star Empire with.

## Options (7)

1. 25 years.
2. 50 years.
3. 100 years.
4. 25 years.
5. 50 years.
6. 100 years.
7. Back.

## Option 1 of 7: 25 years.

Button text key: `theFederation.151.a`

### Shows if

The option is only shown if:

- **Not:** Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.152](https://www.stnewhorizons.org/ai/events/theFederation.152.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.152.md) (`theFederation.152`)

## Option 2 of 7: 50 years.

Button text key: `theFederation.151.b`

### Shows if

The option is only shown if:

- **Not:** Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.153](https://www.stnewhorizons.org/ai/events/theFederation.153.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.153.md) (`theFederation.153`)

## Option 3 of 7: 100 years.

Button text key: `theFederation.151.c`

### Shows if

The option is only shown if:

- **Not:** Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [theFederation.154](https://www.stnewhorizons.org/ai/events/theFederation.154.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.154.md) (`theFederation.154`)

## Option 4 of 7: 25 years.

Button text key: `theFederation.151.a`

### Shows if

The option is only shown if:

- Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [theFederation.152](https://www.stnewhorizons.org/ai/events/theFederation.152.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.152.md) (`theFederation.152`)

## Option 5 of 7: 50 years.

Button text key: `theFederation.151.b`

### Shows if

The option is only shown if:

- Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [theFederation.153](https://www.stnewhorizons.org/ai/events/theFederation.153.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.153.md) (`theFederation.153`)

## Option 6 of 7: 100 years.

Button text key: `theFederation.151.c`

### Shows if

The option is only shown if:

- Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [theFederation.154](https://www.stnewhorizons.org/ai/events/theFederation.154.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.154.md) (`theFederation.154`)

## Option 7 of 7: Back.

Button text key: `theFederation.151.d`

### Shows if

The option is only shown if:

- **Not:** Global flag *"tomed_incident"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.150](https://www.stnewhorizons.org/ai/events/theFederation.150.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)

## Triggered By (2)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`) - via option 1 "Establish a neutral zone."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - via option 1 "Create Neutral Zone along \[borderCountry1.GetSpeciesName\] border.", option 2 "Create Neutral Zone along \[borderCountry2.GetSpeciesName\] border.", option 3 "Create Neutral Zone along \[borderCountry3.GetSpeciesName\] border."

## Triggers (4)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`) - from option 7
- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.152.md) (`theFederation.152`) - from option 1, option 4
- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.153.md) (`theFederation.153`) - from option 2, option 5
- [Proposed Neutral Zone](https://www.stnewhorizons.org/ai/events/theFederation.154.md) (`theFederation.154`) - from option 3, option 6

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
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
