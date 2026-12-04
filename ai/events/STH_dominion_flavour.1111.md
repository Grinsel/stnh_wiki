# Replace an Envoy

- **Type:** Event
- **ID:** `STH_dominion_flavour.1111`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1111](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Replace an Envoy (text key `STH_dominion_flavour.1111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Our fellow changing within \[recent_country_dom_envoy_event.getName\] has identified the perfect target, an Envoy is on route to a conference aboard a lighty protected craft, making them an easy target. We will have them replaced immediately. Our reports have identified a number of other powers that we can then target to harm the relationship between them and \[recent_country_dom_envoy_event.GetName\].

In our experience the solids are so easily manipulated.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "recent country dom envoy event"
    - Is Improving Relations With: Event Target:Recent Country Dom Envoy Event
    - Is Member World: **no**
    - Is Borg Empire: **no**
  - Remember this as target *"dom_envoy_target_1"*
  - Set country flag *"dom_envoy_target_1"* (60 days)
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "recent country dom envoy event"
    - Is Improving Relations With: Event Target:Recent Country Dom Envoy Event
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **Not:** Country flag *"dom_envoy_target_1"* is set
  - Remember this as target *"dom_envoy_target_2"*
  - Set country flag *"dom_envoy_target_2"* (60 days)
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "recent country dom envoy event"
    - Is Harming Relations With: Event Target:Recent Country Dom Envoy Event
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **None of these:**
      - Country flag *"dom_envoy_target_1"* is set
      - Country flag *"dom_envoy_target_2"* is set
  - Remember this as target *"dom_envoy_target_3"*
  - Set country flag *"dom_envoy_target_3"* (60 days)
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "recent country dom envoy event"
    - Is Harming Relations With: Event Target:Recent Country Dom Envoy Event
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **None of these:**
      - Country flag *"dom_envoy_target_1"* is set
      - Country flag *"dom_envoy_target_2"* is set
      - Country flag *"dom_envoy_target_3"* is set
  - Remember this as target *"dom_envoy_target_4"*
  - Set country flag *"dom_envoy_target_4"* (60 days)
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "recent country dom envoy event"
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **None of these:**
      - Country flag *"dom_envoy_target_1"* is set
      - Country flag *"dom_envoy_target_2"* is set
      - Country flag *"dom_envoy_target_3"* is set
      - Country flag *"dom_envoy_target_4"* is set
  - Remember this as target *"dom_envoy_target_5"*
  - Set country flag *"dom_envoy_target_5"* (60 days)

## Options (7)

1. Damage relations with \[dom_envoy_target_1.GetName\].
2. Damage relations with \[dom_envoy_target_2.GetName\].
3. Damage relations with \[dom_envoy_target_3.GetName\].
4. Damage relations with \[dom_envoy_target_4.GetName\].
5. Damage relations with \[dom_envoy_target_5.GetName\].
6. Revised List.
7. Back.

## Option 1 of 7: Damage relations with \[dom_envoy_target_1.GetName\].

Button text key: `STH_dominion_flavour.1111.a`

### Shows if

The option is only shown if:

- Target "dom envoy target 1" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_1"* is set
  - Set country flag *"dom_envoy_target_country"* (60 days)
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1112](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) after 7 days

### Triggers events

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)

### Flags set

`dom_envoy_target_country`

## Option 2 of 7: Damage relations with \[dom_envoy_target_2.GetName\].

Button text key: `STH_dominion_flavour.1111.b`

### Shows if

The option is only shown if:

- Target "dom envoy target 2" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_2"* is set
  - Set country flag *"dom_envoy_target_country"* (60 days)
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1112](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) after 7 days

### Triggers events

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)

### Flags set

`dom_envoy_target_country`

## Option 3 of 7: Damage relations with \[dom_envoy_target_3.GetName\].

Button text key: `STH_dominion_flavour.1111.c`

### Shows if

The option is only shown if:

- Target "dom envoy target 3" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_3"* is set
  - Set country flag *"dom_envoy_target_country"* (60 days)
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1112](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) after 7 days

### Triggers events

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)

### Flags set

`dom_envoy_target_country`

## Option 4 of 7: Damage relations with \[dom_envoy_target_4.GetName\].

Button text key: `STH_dominion_flavour.1111.d`

### Shows if

The option is only shown if:

- Target "dom envoy target 4" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_4"* is set
  - Set country flag *"dom_envoy_target_country"* (60 days)
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1112](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) after 7 days

### Triggers events

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)

### Flags set

`dom_envoy_target_country`

## Option 5 of 7: Damage relations with \[dom_envoy_target_5.GetName\].

Button text key: `STH_dominion_flavour.1111.e`

### Shows if

The option is only shown if:

- Target "dom envoy target 5" exists

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_5"* is set
  - Set country flag *"dom_envoy_target_country"* (60 days)
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1112](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) after 7 days

### Triggers events

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)

### Flags set

`dom_envoy_target_country`

## Option 6 of 7: Revised List.

Button text key: `STH_dominion_flavour.1111.z`

### Effects

- Trigger event [STH_dominion_flavour.1111](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)

## Option 7 of 7: Back.

Button text key: `STH_dominion_flavour.3000.z`

### Effects

- Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (2)

Events that fire this event:

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1110.md) (`STH_dominion_flavour.1110`) - via option 1 "Target \[recent_country_dom_envoy_event_1.GetName\].", option 2 "Target \[recent_country_dom_envoy_event_2.GetName\].", option 3 "Target \[recent_country_dom_envoy_event_3.GetName\].", option 4 "Target \[recent_country_dom_envoy_event_4.GetName\]."
- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`) - via option 6 "Revised List."

## Triggers (3)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 7
- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`) - from option 6
- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) - from option 1, option 2, option 3, option 4, option 5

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`) <- **this event**

## Flags set by this event

`dom_envoy_target_1`, `dom_envoy_target_2`, `dom_envoy_target_3`, `dom_envoy_target_4`, `dom_envoy_target_5`, `dom_envoy_target_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
