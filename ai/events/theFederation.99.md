# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.99`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.99](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.99.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The pursuit of science is one of the founding principles of the Federation, and as such there are few Council Members who oppose initiatives to facilitate it.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has requested the support of the academic leadership on \[member_world_1.Capital.GetName\] to detail a number of research initiatives for the next two years across a number of fields of study.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World**
  - Remember this as target *"member_world_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Remember this as target *"ufp_trill_1"*

## Options (2)

1. Fund member world research programmes.
2. Back.

## Option 1 of 2: Fund member world research programmes.

Button text key: `theFederation.99.f`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 24
- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- Has Active Tradition: Federation Bureau of Industrialisation OR Has adopted tradition **Federation Bureau of Industrialisation**

### Effects

- Trigger event [theFederation.100](https://www.stnewhorizons.org/ai/events/theFederation.100.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Has Energy Credits: Amount: at least 200
  - Has Influence: Amount: at least 200

### Triggers events

- [Research opportunities from member worlds](https://www.stnewhorizons.org/ai/events/theFederation.100.md) (`theFederation.100`)

## Option 2 of 2: Back.

Button text key: `theFederation.99.d`

### Effects

- Trigger event [STH_science.10](https://www.stnewhorizons.org/ai/events/STH_science.10.md)

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)

## Triggered By (2)

Events that fire this event:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - via option 5 "Visit Science Council to adjust research focus."
- [Research opportunities from member worlds](https://www.stnewhorizons.org/ai/events/theFederation.100.md) (`theFederation.100`) - via option 48 "Back."

## Triggers (2)

Events this event fires:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - from option 2
- [Research opportunities from member worlds](https://www.stnewhorizons.org/ai/events/theFederation.100.md) (`theFederation.100`) - from option 1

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
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.99.md) (`theFederation.99`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
