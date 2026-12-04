# War Support

- **Type:** Event
- **ID:** `STH_policy.50`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.50](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** War Support (text key `STH_policy.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Our ongoing \[playerWar.GetName\] continues to cost lives, ships, planets and resources with no end in sight.

Our diplomats urge us to reach out to our neighbours and request they join us in defeating our enemies.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"playerWarCountry"*
- **Random War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as The root scope
  - Remember this as target *"playerWar"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at war
  - Remember this as target *"playerWar_joiner_1"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at peace
    - **If the following is true:**
      - Target "playerWar joiner 1" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerWar joiner 1"
  - Remember this as target *"playerWar_joiner_2"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at peace
    - **If the following is true:**
      - Target "playerWar joiner 1" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerWar joiner 1"
    - **If the following is true:**
      - Target "playerWar joiner 2" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerWar joiner 2"
  - Remember this as target *"playerWar_joiner_3"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at peace
    - **If the following is true:**
      - Target "playerWar joiner 1" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerWar joiner 1"
    - **If the following is true:**
      - Target "playerWar joiner 2" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerWar joiner 2"
  - Remember this as target *"playerWar_joiner_4"*

## Options (5)

1. Contact \[playerWar_joiner_1.GetName\].
2. Contact \[playerWar_joiner_2.GetName\].
3. Contact \[playerWar_joiner_3.GetName\].
4. Contact \[playerWar_joiner_4.GetName\].
5. Revised List.

## Option 1 of 5: Contact \[playerWar_joiner_1.GetName\].

Button text key: `STH_policy.50.a`

### Shows if

The option is only shown if:

- Target "playerWar joiner 1" exists

### Effects

- Set country flag *"policy_war_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerWar joiner 1":**
    - Trigger event [STH_policy.51](https://www.stnewhorizons.org/ai/events/STH_policy.51.md)

### Triggers events

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`)

### Flags set

`policy_war_cooldown`

## Option 2 of 5: Contact \[playerWar_joiner_2.GetName\].

Button text key: `STH_policy.50.b`

### Shows if

The option is only shown if:

- Target "playerWar joiner 2" exists

### Effects

- Set country flag *"policy_war_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerWar joiner 2":**
    - Trigger event [STH_policy.51](https://www.stnewhorizons.org/ai/events/STH_policy.51.md)

### Triggers events

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`)

### Flags set

`policy_war_cooldown`

## Option 3 of 5: Contact \[playerWar_joiner_3.GetName\].

Button text key: `STH_policy.50.c`

### Shows if

The option is only shown if:

- Target "playerWar joiner 3" exists

### Effects

- Set country flag *"policy_war_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerWar joiner 3":**
    - Trigger event [STH_policy.51](https://www.stnewhorizons.org/ai/events/STH_policy.51.md)

### Triggers events

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`)

### Flags set

`policy_war_cooldown`

## Option 4 of 5: Contact \[playerWar_joiner_4.GetName\].

Button text key: `STH_policy.50.d`

### Shows if

The option is only shown if:

- Target "playerWar joiner 4" exists

### Effects

- Set country flag *"policy_war_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerWar joiner 4":**
    - Trigger event [STH_policy.51](https://www.stnewhorizons.org/ai/events/STH_policy.51.md)

### Triggers events

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`)

### Flags set

`policy_war_cooldown`

## Option 5 of 5: Revised List.

Button text key: `STH_policy.40.e`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 5 "Request War Support."

## Triggers (1)

Events this event fires:

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.50.md) (`STH_policy.50`) <- **this event**

## Flags set by this event

`policy_war_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
