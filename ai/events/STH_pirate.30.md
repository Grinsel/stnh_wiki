# Raiding Force Defeated

- **Type:** Event
- **ID:** `STH_pirate.30`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.30](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Raiding Force Defeated (text key `STH_pirate.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

Our forces have successfully destroyed the Raiders threatening our planet.

We have managed to retrieve part of the privateer's cargo, which has been taken from another faction. We can return it or keep it for ourselves.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"current_raiding_country"* is set
- **The source (3rd level):**
  - Fleet flag *"sth_raiding_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"current_raiding_country"* is set
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"raiding_country_overlord"* is set
  - Remember this as target *"raiding_country_overlord"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - Remember this as target *"raiding_target_planet"*
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*
- Remove country flag *"raiding_country_target"*

## Options (2)

1. Keep the loot for ourselves.
2. Return the loot.

## Option 1 of 2: Keep the loot for ourselves.

Button text key: `STH_pirate.30.a`

### Effects

- Large Fixed Minerals Reward: **yes**
- Huge Fixed Energy Reward: **yes**
- Large Fixed Latinum Reward: **yes**
- Large Plus Fixed Dilithium Reward: **yes**
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Trigger event [STH_pirate.31](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md)
- **If the following is true:**
  - Is AI-controlled
  - Target "raiding country overlord" exists
- **Then do:**
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - **Declare War:**
        - **Target:** event_target:raiding_country_overlord
        - Attacker War Goal: Wg Abronath 1

### Triggers events

- [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md) (`STH_pirate.31`)

## Option 2 of 2: Return the loot.

Button text key: `STH_pirate.30.b`

### Effects

- **Random Relation:**
  - **Where:**
    - Is Raiding Country: **no**
  - Large Fixed Minerals Reward: **yes**
  - Huge Fixed Energy Reward: **yes**
  - Large Fixed Latinum Reward: **yes**
  - Large Plus Fixed Dilithium Reward: **yes**
  - Apply opinion modifier *"opinion_medium_boost"* towards The root scope
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Trigger event [STH_pirate.31](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md)
- **If the following is true:**
  - Is AI-controlled
  - Target "raiding country overlord" exists
- **Then do:**
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - **Declare War:**
        - **Target:** event_target:raiding_country_overlord
        - Attacker War Goal: Wg Abronath 1

### Triggers events

- [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md) (`STH_pirate.31`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md) (`STH_pirate.31`) - from option 1, option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.30.md) (`STH_pirate.30`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.30.md) (`STH_pirate.30`) <- **this event**
- depth 1: [Raiding Force Defeated](https://www.stnewhorizons.org/ai/events/STH_pirate.31.md) (`STH_pirate.31`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
