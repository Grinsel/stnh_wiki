# Assimilated Pops

- **Type:** Event
- **ID:** `STH_policy.90`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.90](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Assimilated Pops (text key `STH_policy.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

This taskforce is dedicated to checking for Assimilated Pops Groups within our borders, use this screen to run an ad hoc check across our population.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Councilor Type: Head of Research
  - Remember this as target *"councilor_research"*

## Options (2)

1. Recall Expedition 1.
2. Back

## Option 1 of 2: Recall Expedition 1.

Button text key: `STH_policy.80.a`

### Shows if

The option is only shown if:

- Is not an Assimilator
- Has policy: *"drone_deactivation"* OR Has policy: *"drone_de_assimilation_1"* OR Has policy: *"drone_de_assimilation_2"*
- **Any Controlled Planet:**
  - Is a colony
  - **Any Owned Pop Group:**
    - Is Assimilated Species: **yes**
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Borg De-assimilation Operation

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_borg_situation.200](https://www.stnewhorizons.org/ai/events/sth_borg_situation.200.md)

### Triggers events

- [Active Borg Drones Detected](https://www.stnewhorizons.org/ai/events/sth_borg_situation.200.md) (`sth_borg_situation.200`)

## Option 2 of 2: Back

Button text key: `BACK`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.999](https://www.stnewhorizons.org/ai/events/STH_policy.999.md)

### Triggers events

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)

## Triggers (2)

Events this event fires:

- [Active Borg Drones Detected](https://www.stnewhorizons.org/ai/events/sth_borg_situation.200.md) (`sth_borg_situation.200`) - from option 1
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Assimilated Pops](https://www.stnewhorizons.org/ai/events/STH_policy.90.md) (`STH_policy.90`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
