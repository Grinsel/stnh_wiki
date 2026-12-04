# Promote a Vassal State

- **Type:** Event
- **ID:** `STH_dominion_flavour.6070`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6070](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6070)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Promote a Vassal State (text key `STH_dominion_flavour.6070.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Being a Dominion Member is the ultimate honour for a solid, to serve the Founders should be the goal of all states.

Promote one of our vassals to a fully-fledged Dominion Member with all the perks that come with that.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Is AI-controlled
    - Is Agency Country: **no**
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"domPotentialMember1"*
- **Random Subject:**
  - **Where:**
    - Is AI-controlled
    - Is Agency Country: **no**
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:DomPotentialMember1
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"domPotentialMember2"*
- **Random Subject:**
  - **Where:**
    - Is AI-controlled
    - Is Agency Country: **no**
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:DomPotentialMember1
      - Is Country: Event Target:DomPotentialMember2
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"domPotentialMember3"*
- **Random Subject:**
  - **Where:**
    - Is AI-controlled
    - Is Agency Country: **no**
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:DomPotentialMember1
      - Is Country: Event Target:DomPotentialMember2
      - Is Country: Event Target:DomPotentialMember3
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"domPotentialMember4"*
- **Random Subject:**
  - **Where:**
    - Is AI-controlled
    - Is Agency Country: **no**
    - **None of these:**
      - Is Dominion Member: **yes**
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"klingon_empire"* is set
      - Is Country: Event Target:DomPotentialMember1
      - Is Country: Event Target:DomPotentialMember2
      - Is Country: Event Target:DomPotentialMember3
      - Is Country: Event Target:DomPotentialMember4
      - Country flag *"dominionAccessionState_cooldown"* is set
  - Remember this as target *"domPotentialMember5"*

## Options (7)

1. Make \[domPotentialMember1.GetName\] a Dominion Member.
2. Make \[domPotentialMember2.GetName\] a Dominion Member.
3. Make \[domPotentialMember3.GetName\] a Dominion Member.
4. Make \[domPotentialMember4.GetName\] a Dominion Member.
5. Make \[domPotentialMember5.GetName\] a Dominion Member.
6. Revised List.
7. Back.

## Option 1 of 7: Make \[domPotentialMember1.GetName\] a Dominion Member.

Button text key: `STH_dominion_flavour.6070.a`

### Requires

The option can only be picked if:

- Target "domPotentialMember1" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "domPotentialMember1" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - **Target "domPotentialMember1":**
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World

### Flags set

`dominionAccessionState`

## Option 2 of 7: Make \[domPotentialMember2.GetName\] a Dominion Member.

Button text key: `STH_dominion_flavour.6070.b`

### Requires

The option can only be picked if:

- Target "domPotentialMember2" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "domPotentialMember2" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - **Target "domPotentialMember2":**
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World

### Flags set

`dominionAccessionState`

## Option 3 of 7: Make \[domPotentialMember3.GetName\] a Dominion Member.

Button text key: `STH_dominion_flavour.6070.c`

### Requires

The option can only be picked if:

- Target "domPotentialMember3" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "domPotentialMember3" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - **Target "domPotentialMember3":**
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World

### Flags set

`dominionAccessionState`

## Option 4 of 7: Make \[domPotentialMember4.GetName\] a Dominion Member.

Button text key: `STH_dominion_flavour.6070.d`

### Requires

The option can only be picked if:

- Target "domPotentialMember4" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "domPotentialMember4" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - **Target "domPotentialMember4":**
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World

### Flags set

`dominionAccessionState`

## Option 5 of 7: Make \[domPotentialMember5.GetName\] a Dominion Member.

Button text key: `STH_dominion_flavour.6070.e`

### Requires

The option can only be picked if:

- Target "domPotentialMember5" exists
- **The owner:**
  - Has Energy Credits: Amount: at least 450
  - Has Influence: Amount: at least 300
  - Has Minerals: Amount: at least 300

### Shows if

The option is only shown if:

- Target "domPotentialMember5" exists

### Effects

- Gain Influence -300, Energy Credits -450, Minerals -300
- **The source:**
  - Set country flag *"dominionAccessionState"*
- ***Behind the scenes:***
  - **Target "domPotentialMember5":**
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World

### Flags set

`dominionAccessionState`

## Option 6 of 7: Revised List.

Button text key: `STH_dominion_flavour.5000.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.6070](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md)

### Triggers events

- [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`)

## Option 7 of 7: Back.

Button text key: `STH_dominion_flavour.5000.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (2)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 10 "Convert Vassals to Member Worlds."
- [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`) - via option 6 "Revised List."

## Triggers (2)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 7
- [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`) - from option 6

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
- depth 12: [Promote a Vassal State](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6070.md) (`STH_dominion_flavour.6070`) <- **this event**

## Flags set by this event

`dominionAccessionState`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
