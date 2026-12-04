# STH_borg.61

- **Type:** Event
- **ID:** `STH_borg.61`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.61](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.61)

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

- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Is Assimilated Planet: **no**
    - Is Artificial Planet: **no**
    - Is a colony
  - Remember this as target *"assimilatedPlanet"*
  - **Pick a random country:**
    - **Where:**
      - **Target "assimilatedPlanet":**
        - Has Carrier Flag: Original Owner:@Prev
    - Remember this as target *"assimilatedPlanetOwner"*
  - **Add Threat:**
    - Who: Root
    - `amount = 15`
  - Assimilate Planet: **yes**
  - Transfer ownership to: The controller
  - **The root scope:**
    - **If the following is true:**
      - Target "assimilatedPlanetOwner" exists
      - Is at war with Target "assimilatedPlanetOwner"
    - **Then do:**
      - **Target "assimilatedPlanetOwner":**
        - Assimilate Planet War Exhaustion: **yes**
- **Random Controlled Planet:**
  - **Where:**
    - Is Assimilated Planet: **no**
    - Is Artificial Planet: OR Is Starship Planet:
    - Is a colony
  - Assimilate Planet: **yes**
- **Random Controlled Planet:**
  - **Where:**
    - Is Assimilated Planet: **yes**
    - Is a colony
    - **Not:** Is Controlled By: Owner
  - Transfer ownership to: The controller
- **If the following is true:**
  - Has ascension perk **The Weak will Perish**
- **Then do:**
  - Complete Crisis Objective: Crisobj Assimilate Planet

## Triggered By (1)

Events that fire this event:

- [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md)
- depth 1: [`STH_borg.51`](https://www.stnewhorizons.org/ai/events/STH_borg.51.md)
- depth 1: [`STH_borg.52`](https://www.stnewhorizons.org/ai/events/STH_borg.52.md)
- depth 1: [`STH_borg.61`](https://www.stnewhorizons.org/ai/events/STH_borg.61.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
