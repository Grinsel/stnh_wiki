# Assuming Direct Control

- **Type:** Event
- **ID:** `STH_dominion_flavour.3030`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3030](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Assuming Direct Control (text key `STH_dominion_flavour.3030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

For thousands of years the Dominion has been expanding. Surrounding the Great Link is a core under the direct authority of our most loyal slaves, the Vorta and Jem'Hadar. Around that, a layer of Dominion members, misdirection, rumors, and deceit. Even our most loyal citizens do not know the truth about the true leaders of the Dominion.

Yet at times, even this strategy must be re-thought - and a planet that belongs to our members must be brought under our direct and full control. This can not be done easily or cheaply, and there have been cases where a member chooses to rebel, rather than to accept our dictate. That is the way of things - and this is why the Jem'Hadar are always ready to crush any rebellion.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"member_capital"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - **The planet:**
          - Is Planet: Event Target:Member Capital
    - Remember this as target *"MemberPlanet1"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet1
        - **The planet:**
          - Is Planet: Event Target:Member Capital
    - Remember this as target *"MemberPlanet2"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - **The planet:**
          - Is Planet: Event Target:Member Capital
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet1
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet2
    - Remember this as target *"MemberPlanet3"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - **The planet:**
          - Is Planet: Event Target:Member Capital
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet1
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet2
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet3
    - Remember this as target *"MemberPlanet4"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - **The planet:**
          - Is Planet: Event Target:Member Capital
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet1
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet2
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet3
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet4
    - Remember this as target *"MemberPlanet5"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - **The planet:**
          - Is Planet: Event Target:Member Capital
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet1
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet2
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet3
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet4
        - **The planet:**
          - Is Planet: Event Target:MemberPlanet5
    - Remember this as target *"MemberPlanet6"*

## Options (9)

1. Demand \[MemberPlanet1.GetName\].
2. Demand \[MemberPlanet2.GetName\].
3. Demand \[MemberPlanet3.GetName\].
4. Demand \[MemberPlanet4.GetName\].
5. Demand \[MemberPlanet5.GetName\].
6. Demand \[MemberPlanet6.GetName\].
7. Demand \[member_capital.GetName\].
8. Revise List.
9. Back.

## Option 1 of 9: Demand \[MemberPlanet1.GetName\].

Button text key: `STH_dominion_flavour.3030.a`

**Tooltip:** *At a cost of 250 Influence, we assume direct control over \[MemberPlanet1.GetName\]. This will cause a large -125 impact to our relations with the \[From.GetName\], due to the loss of the world.* (key `STH_dominion_flavour.3030.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 250

### Shows if

The option is only shown if:

- Target "MemberPlanet1" exists

### Effects

- **Target "MemberPlanet1":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- Huge Fixed Influence Cost: **yes**
- **The source:**
  - Apply opinion modifier *"opinion_demanded_planet"* towards The root scope

## Option 2 of 9: Demand \[MemberPlanet2.GetName\].

Button text key: `STH_dominion_flavour.3030.b`

**Tooltip:** *At a cost of 250 Influence, we assume direct control over \[MemberPlanet2.GetName\]. This will cause a large -125 impact to our relations with the \[From.GetName\], due to the loss of the world.* (key `STH_dominion_flavour.3030.b.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 250

### Shows if

The option is only shown if:

- Target "MemberPlanet2" exists

### Effects

- **Target "MemberPlanet2":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- Huge Fixed Influence Cost: **yes**
- **The source:**
  - Apply opinion modifier *"opinion_demanded_planet"* towards The root scope

## Option 3 of 9: Demand \[MemberPlanet3.GetName\].

Button text key: `STH_dominion_flavour.3030.c`

**Tooltip:** *At a cost of 250 Influence, we assume direct control over \[MemberPlanet3.GetName\]. This will cause a large -125 impact to our relations with the \[From.GetName\], due to the loss of the world.* (key `STH_dominion_flavour.3030.c.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 250

### Shows if

The option is only shown if:

- Target "MemberPlanet3" exists

### Effects

- **Target "MemberPlanet3":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- Huge Fixed Influence Cost: **yes**
- **The source:**
  - Apply opinion modifier *"opinion_demanded_planet"* towards The root scope

## Option 4 of 9: Demand \[MemberPlanet4.GetName\].

Button text key: `STH_dominion_flavour.3030.d`

**Tooltip:** *At a cost of 250 Influence, we assume direct control over \[MemberPlanet4.GetName\]. This will cause a large -125 impact to our relations with the \[From.GetName\], due to the loss of the world.* (key `STH_dominion_flavour.3030.d.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 250

### Shows if

The option is only shown if:

- Target "MemberPlanet4" exists

### Effects

- **Target "MemberPlanet4":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- Huge Fixed Influence Cost: **yes**
- **The source:**
  - Apply opinion modifier *"opinion_demanded_planet"* towards The root scope

## Option 5 of 9: Demand \[MemberPlanet5.GetName\].

Button text key: `STH_dominion_flavour.3030.e`

**Tooltip:** *At a cost of 250 Influence, we assume direct control over \[MemberPlanet5.GetName\]. This will cause a large -125 impact to our relations with the \[From.GetName\], due to the loss of the world.* (key `STH_dominion_flavour.3030.e.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 250

### Shows if

The option is only shown if:

- Target "MemberPlanet5" exists

### Effects

- **Target "MemberPlanet5":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- Huge Fixed Influence Cost: **yes**
- **The source:**
  - Apply opinion modifier *"opinion_demanded_planet"* towards The root scope

## Option 6 of 9: Demand \[MemberPlanet6.GetName\].

Button text key: `STH_dominion_flavour.3030.f`

**Tooltip:** *At a cost of 250 Influence, we assume direct control over \[MemberPlanet6.GetName\]. This will cause a large -125 impact to our relations with the \[From.GetName\], due to the loss of the world.* (key `STH_dominion_flavour.3030.f.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 250

### Shows if

The option is only shown if:

- Target "MemberPlanet6" exists

### Effects

- **Target "MemberPlanet6":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- Huge Fixed Influence Cost: **yes**
- **The source:**
  - Apply opinion modifier *"opinion_demanded_planet"* towards The root scope

## Option 7 of 9: Demand \[member_capital.GetName\].

Button text key: `STH_dominion_flavour.3030.g`

**Tooltip:** *At a cost of 350 Influence, we assume direct control over the Capital world of \[member_capital.GetName\]. This will cause an extremely large -175 impact to our relations with the \[From.GetName\], due to the loss of their world.* (key `STH_dominion_flavour.3030.g.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 350

### Shows if

The option is only shown if:

- Target "member capital" exists

### Effects

- **Target "member capital":**
  - Transfer ownership to: The root scope
  - **Starbase:**
    - Transfer ownership to: The root scope
- **The source:**
  - Apply opinion modifier *"opinion_demanded_capital"* towards The root scope
- Massive Fixed Influence Cost: **yes**

## Option 8 of 9: Revise List.

Button text key: `STH_dominion_flavour.3030.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3030](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md)

### Triggers events

- [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`)

## Option 9 of 9: Back.

Button text key: `STH_dominion_flavour.3030.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

## Triggered By (2)

Events that fire this event:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 3 "Demand Planet from \[from.GetName\]."
- [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`) - via option 8 "Revise List."

## Triggers (2)

Events this event fires:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 9
- [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`) - from option 8

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 12: [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)
- depth 13: [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)
- depth 14: [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
