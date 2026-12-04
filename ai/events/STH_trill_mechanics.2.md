# Trill Symbiosis

- **Type:** Event
- **ID:** `STH_trill_mechanics.2`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Trill Symbiosis (text key `STH_trill_mechanics.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_trill` ([image](https://www.stnewhorizons.org/pictures/trill.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

Ever since the first marsupial Trill was joined with the Trill Symbiont, both species have lived in unison together, forming a partnership that has become the cornerstone of Trill society. The Trill Symbiosis Commission was setup to ensure that this harmony continues, they asses initiates and support the Guardians who tend to the Symbionts in their natural environment.

## Trigger Conditions

The event can only fire if:

- Country flag *"trill_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"trill_symbiont_count"* = 0
- **Create a new country:**
  - Name: Trill Symbiosis Commission
  - Type: Agency
  - Authority: Agency
  - Civics: Root
  - Species: Root
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Trill.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - purple
      - black
      - null
      - null
  - Ethos: Root
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this globally as target *"trill_symbiosis_commission"*
    - Set country flag *"trill_symbiosis_commission"*
    - Establish Communications No Message: Root

## Options (1)

1. Form the Commission.

## Option 1 of 1: Form the Commission.

Button text key: `STH_trill_mechanics.2.a`

**Tooltip:** *The Commission is available via the Contacts menu and allows the recruiting and joining of Trill hosts and Symbionts.* (key `STH_trill_mechanics.2.a.tooltip`)

### Effects

- Set country flag *"trill_symbiosis_commission_formed"*
- Medium Fixed Unity Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.10](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) after 1 days

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`)

### Flags set

`trill_symbiosis_commission_formed`

## Triggered By (1)

Events that fire this event:

- [`STH_trill_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`) - from option 1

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md) (`STH_trill_mechanics.11`)
- depth 11: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`)
- depth 12: [Trill Symbiosis](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.2.md) (`STH_trill_mechanics.2`) <- **this event**

## Flags set by this event

`trill_symbiosis_commission`, `trill_symbiosis_commission_formed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
