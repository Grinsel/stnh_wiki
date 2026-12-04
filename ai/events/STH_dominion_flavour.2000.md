# STH_dominion_flavour.2000

- **Type:** Event
- **ID:** `STH_dominion_flavour.2000`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2000](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**
- **Not:** Country flag *"dominion_the_ship"* is set
- **For any neighboring country where:**
  - Has Normal Events: **yes**
  - Has communications with The root scope
  - **For any system within borders where:**
    - **Any System Planet:**
      - Is not a colony
      - Is M Class: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 20
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 60

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominion_the_ship"*
- **Random Neighbor Country:**
  - **Where:**
    - Has Normal Events: **yes**
    - Has communications with The root scope
    - **For any system within borders where:**
      - **Any System Planet:**
        - Is not a colony
        - Is M Class: **yes**
  - Remember this as target *"crashPlanetSystemOwner"*
- **Pick a random owned fleet:**
  - **Where:**
    - Num Ships: at least 2
    - Ship class is **Military Ship**
    - Is In Combat: **no**
    - The leader exists
    - **The leader:**
      - **The species:**
        - Species class is **Morphogenic**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 1000`
      - **Distance To Empire:**
        - Who: Event Target:CrashPlanetSystemOwner
        - Distance: at most 50
    - **Modifier:**
      - `add = 100`
      - **Distance To Empire:**
        - Who: Event Target:CrashPlanetSystemOwner
        - Distance: at most 100
  - **The leader:**
    - Remember this globally as target *"theShipLeader"*
  - Remember this as target *"the_ship_fleet"*
- **Closest System:**
  - +1 Min Steps
  - **Where:**
    - Has an owner
    - **The owner:**
      - Is the same as Target "crashPlanetSystemOwner"
    - **Any System Planet:**
      - Is not a colony
      - Is M Class: **yes**
  - Remember this as target *"crashPlanetSystem"*
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
      - Is M Class: **yes**
    - Remember this as target *"crashPlanet"*
    - Set Carrier Flag: The Ship Project
- Trigger event [STH_dominion_flavour.2001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2001.md)
- **Target "crashPlanetSystemOwner":**
  - Trigger event [STH_dominion_flavour.2002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2002.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (2)

Events this event fires:

- [Missing Ship](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2001.md) (`STH_dominion_flavour.2001`) - from the event's own effects (not a specific option)
- [Anomalous Readings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2002.md) (`STH_dominion_flavour.2002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md) <- **this event**
- depth 1: [Missing Ship](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2001.md) (`STH_dominion_flavour.2001`)
- depth 1: [Anomalous Readings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2002.md) (`STH_dominion_flavour.2002`)

## Flags set by this event

`dominion_the_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
