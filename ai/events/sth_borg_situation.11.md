# sth_borg_situation.11

- **Type:** Event
- **ID:** `sth_borg_situation.11`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.11](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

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

- [`sth_borg_situation.10`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_borg_situation.10`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.10.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.10`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.10.md)
- depth 1: [`sth_borg_situation.11`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.11.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
