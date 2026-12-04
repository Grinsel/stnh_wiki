# Expand the Dominion

- **Type:** Event
- **ID:** `STH_dominion_flavour.5000`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5000](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Expand the Dominion (text key `STH_dominion_flavour.5000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The mighty Dominion has never succeeded by standing still and we have a number of allies within our current alliance who would should welcome the chance to join the Dominion and share in the benefits that all members share. We have identified the targets below with whom we should start to open diplomatic links with and prepare them for the process of signing our treaties and embracing our might. We should be prepared that not all the states may welcome integration, but ultimately only the will of the Great Link matters.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Federation Ally:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"hegemonyMember1"*
- **Random Federation Ally:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:HegemonyMember1
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"hegemonyMember2"*
- **Random Federation Ally:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:HegemonyMember1
      - Is Country: Event Target:HegemonyMember2
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"hegemonyMember3"*
- **Random Federation Ally:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:HegemonyMember1
      - Is Country: Event Target:HegemonyMember2
      - Is Country: Event Target:HegemonyMember3
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"hegemonyMember4"*
- **Random Federation Ally:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:HegemonyMember1
      - Is Country: Event Target:HegemonyMember2
      - Is Country: Event Target:HegemonyMember3
      - Is Country: Event Target:HegemonyMember4
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"hegemonyMember5"*
- **Random Federation Ally:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:HegemonyMember1
      - Is Country: Event Target:HegemonyMember2
      - Is Country: Event Target:HegemonyMember3
      - Is Country: Event Target:HegemonyMember4
      - Is Country: Event Target:HegemonyMember5
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"hegemonyMember6"*

## Options (8)

1. \[hegemonyMember1.GetName\].
2. \[hegemonyMember2.GetName\].
3. \[hegemonyMember3.GetName\].
4. \[hegemonyMember4.GetName\].
5. \[hegemonyMember5.GetName\].
6. \[hegemonyMember6.GetName\].
7. Revised List.
8. Back.

## Option 1 of 8: \[hegemonyMember1.GetName\].

Button text key: `STH_dominion_flavour.5000.a`

### Requires

The option can only be picked if:

- Target "hegemonyMember1" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "hegemonyMember1" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)

### Flags set

`dominionAccessionState`

## Option 2 of 8: \[hegemonyMember2.GetName\].

Button text key: `STH_dominion_flavour.5000.b`

### Requires

The option can only be picked if:

- Target "hegemonyMember2" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "hegemonyMember2" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)

### Flags set

`dominionAccessionState`

## Option 3 of 8: \[hegemonyMember3.GetName\].

Button text key: `STH_dominion_flavour.5000.c`

### Requires

The option can only be picked if:

- Target "hegemonyMember3" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "hegemonyMember3" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)

### Flags set

`dominionAccessionState`

## Option 4 of 8: \[hegemonyMember4.GetName\].

Button text key: `STH_dominion_flavour.5000.d`

### Requires

The option can only be picked if:

- Target "hegemonyMember4" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "hegemonyMember4" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)

### Flags set

`dominionAccessionState`

## Option 5 of 8: \[hegemonyMember5.GetName\].

Button text key: `STH_dominion_flavour.5000.e`

### Requires

The option can only be picked if:

- Target "hegemonyMember5" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "hegemonyMember5" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)

### Flags set

`dominionAccessionState`

## Option 6 of 8: \[hegemonyMember6.GetName\].

Button text key: `STH_dominion_flavour.5000.f`

### Requires

The option can only be picked if:

- Target "hegemonyMember6" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "hegemonyMember6" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) after 360 days (random delay up to 100 days)

### Triggers events

- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)

### Flags set

`dominionAccessionState`

## Option 7 of 8: Revised List.

Button text key: `STH_dominion_flavour.5000.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md)

### Triggers events

- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`)

## Option 8 of 8: Back.

Button text key: `STH_dominion_flavour.5000.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (2)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 7 "Invite an ally to join the Dominion."
- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`) - via option 7 "Revised List."

## Triggers (3)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 8
- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`) - from option 7
- [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) - from option 1, option 2, option 3, option 4, option 5, option 6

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
- depth 12: [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`) <- **this event**

## Flags set by this event

`dominionAccessionState`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
