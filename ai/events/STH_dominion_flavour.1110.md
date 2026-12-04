# Replace an Envoy

- **Type:** Event
- **ID:** `STH_dominion_flavour.1110`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1110](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Replace an Envoy (text key `STH_dominion_flavour.1110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The solids rely heavily on their diplomats and envoys using primitive words to convey their messages, these envoys make easy targets for us to replace and seed mistrust between the solids, especially when they are so filled with lies and deceit to begin with. One member of the Great Link will seize the opportunity to infiltrate and pose as an envoy before attempting to harm relations between two different powers.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Relation:**
  - **Where:**
    - **Not:** Is Improving Relations With: Root
    - **Not:** Country flag *"recent_envoy_event"* is set
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - **Not:** Country flag *"recent_country_dom_envoy_event"* is set
  - Remember this as target *"recent_country_dom_envoy_event_1"*
  - Set country flag *"recent_country_dom_envoy_event_1"* (10 days)
- **Random Relation:**
  - **Where:**
    - **Not:** Is Improving Relations With: Root
    - **Not:** Country flag *"recent_envoy_event"* is set
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - **None of these:**
      - Country flag *"recent_country_dom_envoy_event"* is set
      - Country flag *"recent_country_dom_envoy_event_1"* is set
  - Remember this as target *"recent_country_dom_envoy_event_2"*
  - Set country flag *"recent_country_dom_envoy_event_2"* (10 days)
- **Random Relation:**
  - **Where:**
    - **Not:** Is Improving Relations With: Root
    - **Not:** Country flag *"recent_envoy_event"* is set
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - **None of these:**
      - Country flag *"recent_country_dom_envoy_event"* is set
      - Country flag *"recent_country_dom_envoy_event_1"* is set
      - Country flag *"recent_country_dom_envoy_event_2"* is set
  - Remember this as target *"recent_country_dom_envoy_event_3"*
  - Set country flag *"recent_country_dom_envoy_event_3"* (10 days)
- **Random Relation:**
  - **Where:**
    - **Not:** Is Improving Relations With: Root
    - **Not:** Country flag *"recent_envoy_event"* is set
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - Is Member World: **no**
    - Is Borg Empire: **no**
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
    - **Not:** Is the same species as The root scope
    - **Not:** Is the same species as The root scope -> Ruler
    - **None of these:**
      - Country flag *"recent_country_dom_envoy_event"* is set
      - Country flag *"recent_country_dom_envoy_event_1"* is set
      - Country flag *"recent_country_dom_envoy_event_2"* is set
      - Country flag *"recent_country_dom_envoy_event_3"* is set
  - Remember this as target *"recent_country_dom_envoy_event_4"*
  - Set country flag *"recent_country_dom_envoy_event_4"* (10 days)

## Options (5)

1. Target \[recent_country_dom_envoy_event_1.GetName\].
2. Target \[recent_country_dom_envoy_event_2.GetName\].
3. Target \[recent_country_dom_envoy_event_3.GetName\].
4. Target \[recent_country_dom_envoy_event_4.GetName\].
5. Back.

## Option 1 of 5: Target \[recent_country_dom_envoy_event_1.GetName\].

Button text key: `STH_dominion_flavour.1110.a`

### Shows if

The option is only shown if:

- Target "recent country dom envoy event 1" exists
- **Target "recent country dom envoy event 1":**
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Improve Relations
    - Leader Class: Official

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event_1"* is set
  - Set country flag *"recent_country_dom_envoy_event"* (650 days)
  - Remember this as target *"recent_country_dom_envoy_event"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
      - Leader Class: Official
    - Set leader flag *"changling_envoy"*
    - Remember this as target *"changling_envoy"*
    - Gain trait: **Shapeshifter**
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1111](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) after 1 days
  - Set country flag *"recent_dom_envoy_event"* (600 days)

### Triggers events

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)

### Flags set

`changling_envoy`, `recent_country_dom_envoy_event`, `recent_dom_envoy_event`

## Option 2 of 5: Target \[recent_country_dom_envoy_event_2.GetName\].

Button text key: `STH_dominion_flavour.1110.b`

### Shows if

The option is only shown if:

- Target "recent country dom envoy event 2" exists
- **Target "recent country dom envoy event 2":**
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Improve Relations
    - Leader Class: Official

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event_2"* is set
  - Set country flag *"recent_country_dom_envoy_event"* (650 days)
  - Remember this as target *"recent_country_dom_envoy_event"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
      - Leader Class: Official
    - Set leader flag *"changling_envoy"*
    - Remember this as target *"changling_envoy"*
    - Gain trait: **Shapeshifter**
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1111](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) after 1 days
  - Set country flag *"recent_dom_envoy_event"* (600 days)

### Triggers events

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)

### Flags set

`changling_envoy`, `recent_country_dom_envoy_event`, `recent_dom_envoy_event`

## Option 3 of 5: Target \[recent_country_dom_envoy_event_3.GetName\].

Button text key: `STH_dominion_flavour.1110.c`

### Shows if

The option is only shown if:

- Target "recent country dom envoy event 3" exists
- **Target "recent country dom envoy event 3":**
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Improve Relations
    - Leader Class: Official

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event_3"* is set
  - Set country flag *"recent_country_dom_envoy_event"* (650 days)
  - Remember this as target *"recent_country_dom_envoy_event"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
      - Leader Class: Official
    - Set leader flag *"changling_envoy"*
    - Remember this as target *"changling_envoy"*
    - Gain trait: **Shapeshifter**
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1111](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) after 1 days
  - Set country flag *"recent_dom_envoy_event"* (600 days)

### Triggers events

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)

### Flags set

`changling_envoy`, `recent_country_dom_envoy_event`, `recent_dom_envoy_event`

## Option 4 of 5: Target \[recent_country_dom_envoy_event_4.GetName\].

Button text key: `STH_dominion_flavour.1110.d`

### Shows if

The option is only shown if:

- Target "recent country dom envoy event 4" exists
- **Target "recent country dom envoy event 4":**
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Improve Relations
    - Leader Class: Official

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event_4"* is set
  - Set country flag *"recent_country_dom_envoy_event"* (650 days)
  - Remember this as target *"recent_country_dom_envoy_event"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Improve Relations
      - Leader Class: Official
    - Set leader flag *"changling_envoy"*
    - Remember this as target *"changling_envoy"*
    - Gain trait: **Shapeshifter**
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1111](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) after 1 days
  - Set country flag *"recent_dom_envoy_event"* (600 days)

### Triggers events

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)

### Flags set

`changling_envoy`, `recent_country_dom_envoy_event`, `recent_dom_envoy_event`

## Option 5 of 5: Back.

Button text key: `STH_dominion_flavour.3000.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 2 "Replace an Envoy."

## Triggers (2)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 5
- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`) - from option 1, option 2, option 3, option 4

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
- depth 12: [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1110.md) (`STH_dominion_flavour.1110`) <- **this event**

## Flags set by this event

`changling_envoy`, `recent_country_dom_envoy_event`, `recent_country_dom_envoy_event_1`, `recent_country_dom_envoy_event_2`, `recent_country_dom_envoy_event_3`, `recent_country_dom_envoy_event_4`, `recent_dom_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
