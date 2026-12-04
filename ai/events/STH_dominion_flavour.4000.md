# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.4000`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4000](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Solids can not be trusted. A Changeling can be assigned to eliminate and take the place of an enemy leader, where they can work to further \[Root.GetAdj\] interests.

As the years pass, they will gather more intelligence which will be shared on their exfiltration. However, the longer they are in place the greater the risk of their detection.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Valid Dominion Target: **yes**
    - Has Established Contact: Event Target:The Dominion
    - **None of these:**
      - Country flag *"dominionAccessionState_cooldown"* is set
      - Country flag *"dom_member_target_2"* is set
      - Country flag *"dom_member_target_3"* is set
      - Country flag *"dom_member_target_4"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
  - Set country flag *"dom_member_target_1"* (360 days)
  - Remember this as target *"dom_member_target_1"*
- **Pick a random country:**
  - **Where:**
    - Is Valid Dominion Target: **yes**
    - Has Established Contact: Event Target:The Dominion
    - **None of these:**
      - Country flag *"dominionAccessionState_cooldown"* is set
      - Country flag *"dom_member_target_1"* is set
      - Country flag *"dom_member_target_3"* is set
      - Country flag *"dom_member_target_4"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
  - Set country flag *"dom_member_target_2"* (360 days)
  - Remember this as target *"dom_member_target_2"*
- **Pick a random country:**
  - **Where:**
    - Is Valid Dominion Target: **yes**
    - Has Established Contact: Event Target:The Dominion
    - **None of these:**
      - Country flag *"dominionAccessionState_cooldown"* is set
      - Country flag *"dom_member_target_1"* is set
      - Country flag *"dom_member_target_2"* is set
      - Country flag *"dom_member_target_4"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
  - Set country flag *"dom_member_target_3"* (360 days)
  - Remember this as target *"dom_member_target_3"*
- **Pick a random country:**
  - **Where:**
    - Is Valid Dominion Target: **yes**
    - Has Established Contact: Event Target:The Dominion
    - **None of these:**
      - Country flag *"dominionAccessionState_cooldown"* is set
      - Country flag *"dom_member_target_1"* is set
      - Country flag *"dom_member_target_2"* is set
      - Country flag *"dom_member_target_3"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set
  - Set country flag *"dom_member_target_4"* (360 days)
  - Remember this as target *"dom_member_target_4"*

## Options (6)

1. Target \[dom_member_target_1.GetName\].
2. Target \[dom_member_target_2.GetName\].
3. Target \[dom_member_target_3.GetName\].
4. Target \[dom_member_target_4.GetName\].
5. Back.
6. Do Nothing.

## Option 1 of 6: Target \[dom_member_target_1.GetName\].

Button text key: `STH_dominion_flavour.4000.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 999
- Has Unity: Amount: more than 550

### Shows if

The option is only shown if:

- Target "dom member target 1" exists

### Effects

- Gain Influence -1000, Unity +550
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"dom_member_target_cooldown"* (7200 days)
    - Set country flag *"dominion_force_cooldown"* (7200 days)
  - **Otherwise:**
    - Set country flag *"dom_member_target_cooldown"* (3600 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_member_target_1"* is set
  - Trigger event [STH_dominion_flavour.4001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) after 2 days
  - Set country flag *"dom_member_target_country"* (200 days)

### Triggers events

- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`)

### Flags set

`dom_member_target_cooldown`, `dom_member_target_country`, `dominion_force_cooldown`

## Option 2 of 6: Target \[dom_member_target_2.GetName\].

Button text key: `STH_dominion_flavour.4000.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 999
- Has Unity: Amount: more than 550

### Shows if

The option is only shown if:

- Target "dom member target 2" exists

### Effects

- Gain Influence -1000, Unity +550
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"dom_member_target_cooldown"* (7200 days)
    - Set country flag *"dominion_force_cooldown"* (7200 days)
  - **Otherwise:**
    - Set country flag *"dom_member_target_cooldown"* (4000 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_member_target_2"* is set
  - Trigger event [STH_dominion_flavour.4001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) after 2 days
  - Set country flag *"dom_member_target_country"* (200 days)

### Triggers events

- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`)

### Flags set

`dom_member_target_cooldown`, `dom_member_target_country`, `dominion_force_cooldown`

## Option 3 of 6: Target \[dom_member_target_3.GetName\].

Button text key: `STH_dominion_flavour.4000.c`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 999
- Has Unity: Amount: more than 550

### Shows if

The option is only shown if:

- Target "dom member target 3" exists

### Effects

- Gain Influence -1000, Unity +550
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"dom_member_target_cooldown"* (7200 days)
    - Set country flag *"dominion_force_cooldown"* (7200 days)
  - **Otherwise:**
    - Set country flag *"dom_member_target_cooldown"* (4000 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_member_target_3"* is set
  - Trigger event [STH_dominion_flavour.4001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) after 2 days
  - Set country flag *"dom_member_target_country"* (200 days)

### Triggers events

- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`)

### Flags set

`dom_member_target_cooldown`, `dom_member_target_country`, `dominion_force_cooldown`

## Option 4 of 6: Target \[dom_member_target_4.GetName\].

Button text key: `STH_dominion_flavour.4000.d`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 999
- Has Unity: Amount: more than 550

### Shows if

The option is only shown if:

- Target "dom member target 4" exists

### Effects

- Gain Influence -1000, Unity +550
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"dom_member_target_cooldown"* (7200 days)
    - Set country flag *"dominion_force_cooldown"* (7200 days)
  - **Otherwise:**
    - Set country flag *"dom_member_target_cooldown"* (4000 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_member_target_4"* is set
  - Trigger event [STH_dominion_flavour.4001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) after 2 days
  - Set country flag *"dom_member_target_country"* (200 days)

### Triggers events

- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`)

### Flags set

`dom_member_target_cooldown`, `dom_member_target_country`, `dominion_force_cooldown`

## Option 5 of 6: Back.

Button text key: `STH_dominion_flavour.3001.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md)

### Triggers events

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)

## Option 6 of 6: Do Nothing.

Button text key: `STH_dominion_flavour.1001.z`

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 6 "Expand the Dominion's Reach."

## Triggers (2)

Events this event fires:

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - from option 5
- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`) - from option 1, option 2, option 3, option 4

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
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`) <- **this event**

## Flags set by this event

`dom_member_target_1`, `dom_member_target_2`, `dom_member_target_3`, `dom_member_target_4`, `dom_member_target_cooldown`, `dom_member_target_country`, `dominion_force_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
