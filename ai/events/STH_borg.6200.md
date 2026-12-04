# STH_borg.6200

- **Type:** Event
- **ID:** `STH_borg.6200`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6200](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Undine Empire: **no**
- The source exists
- **The source:**
  - Is Borg Empire: **yes**
  - Is an Assimilator empire
- **FROMFROM:**
  - **The fleet:**
    - **Not:** Fleet flag *"borg_ship_boarding_cooldown"* is set
  - Is Hero Ship: **no**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Deep Space Station**
    - Ship size is **Nor-Class Station**
- **FromFromFrom:**
  - **The fleet:**
    - **None of these:**
      - Fleet flag *"borg_ship_boarding_cooldown"* is set
      - Fleet flag *"borg_fleet_assimilation_cooldown_fixed"* is set
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Deep Space Station**
    - Ship size is **Nor-Class Station**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - Remember this as target *"borg_invaded_ship"*
- **FromFromFrom:**
  - Remember this as target *"borg_assimilator_vessel"*
- **Randomly choose one of:**
  - **60:**
  - **40:**
    - **THIS:**
      - Trigger event [STH_borg.6201](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) after 2 days
    - **FROMFROM:**
      - **The fleet:**
        - **Set Timed Fleet Flag:**
          - Flag: Borg Ship Boarding Cooldown
          - `days = 10`
    - **FROMFROMFROM:**
      - **The fleet:**
        - **Set Timed Fleet Flag:**
          - Flag: Borg Ship Boarding Cooldown
          - `days = 10`
    - **Modifier:**
      - `factor = 0.5`
      - Is player-controlled
    - **Modifier:**
      - `factor = 3.5`
      - **The source:**
        - Has Active Tradition: Assimilation Traditions Finished

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disengaged_victim`

## Triggers (1)

Events this event fires:

- [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md) <- **this event**
- depth 1: [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`)
- depth 2: [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`)
- depth 2: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- depth 2: [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- depth 2: [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`)
- depth 2: [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md)
- depth 3: [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`)

## Flags set by this event

`borg_ship_boarding_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
