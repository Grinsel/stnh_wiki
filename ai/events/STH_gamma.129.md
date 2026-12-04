# The Quickening, a cure found

- **Type:** Event
- **ID:** `STH_gamma.129`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.129](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.129)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** The Quickening, a cure found (text key `STH_gamma.129.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_quickening2` ([image](https://www.stnewhorizons.org/pictures/the_quickening_2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Our medical team and scientists believe they have found a major breakthrough in deciphering the Teplan blight. With this hard work our Chief Medical Officer believes future generations of Teplans may be immune to the effects of this terrible disease. \[gamma_leader_name.GetName\] feels that the fleet has lingered to long in hostile territory and having helped the stricken Teplans we should move on before we are detected.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set
    - **Not:** Country flag *"gamma_mission_teplan"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"gamma_mission_teplan"*
  - Set country flag *"cured_the_quickening"*
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. The Teplans are cured.

## Option 1 of 1: The Teplans are cured.

Button text key: `STH_gamma.129.a`

### Effects

- **If the following is true:**
  - **The owner:**
    - Has Established Contact: Event Target:The Dominion
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_gamma.125](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) after 4 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - **Modify Species:**
      - Species: Event Target:TeplanSpecies
      - Base: Event Target:TeplanSpecies
      - Lose trait: **The Teplan blight**
      - Lose trait: **Short Lived**
      - Gain trait: **Naturally Rebellious**
      - Change Scoped Species: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`)
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (1)

Events that fire this event:

- [`STH_gamma.123`](https://www.stnewhorizons.org/ai/events/STH_gamma.123.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [The Quickening, a cure found](https://www.stnewhorizons.org/ai/events/STH_gamma.129.md) (`STH_gamma.129`) <- **this event**

## Flags set by this event

`cured_the_quickening`, `gamma_mission_teplan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
