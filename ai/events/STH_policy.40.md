# Peacekeeping

- **Type:** Event
- **ID:** `STH_policy.40`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.40](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Peacekeeping (text key `STH_policy.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

When war spreads out across the Quadrant it threatens every world, the lives of countless, the safety of our allies, and the security of our own borders. Whatever reason most compels us to act we have a chance to use our power and influence to attempt to end an ongoing war.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at war
    - **For any country where:**
      - Is a normal country
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - Is at war with The previous scope
  - **Random War:**
    - **Where:**
      - **Attacker:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - Is at war
        - **Not:** Is the same as The root scope
      - **Defender:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - Is at war
        - **Not:** Is the same as The root scope
      - **Any one of:**
        - **Attacker:**
          - **For any neighboring country where:**
            - Is the same as The root scope
        - **Defender:**
          - **For any neighboring country where:**
            - Is the same as The root scope
    - Remember this as target *"policyWar1"*
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `add = 1000`
        - **Any War Participant:**
          - Is player-controlled
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at war
    - **For any country where:**
      - Is a normal country
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - Is at war with The previous scope
      - **For any war where:**
        - **If the following is true:**
          - Target "policyWar1" exists
        - **Then do:**
          - **Not:** Is the same as Target "policyWar1"
  - **Random War:**
    - **Where:**
      - **Attacker:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - Is at war
        - **Not:** Is the same as The root scope
      - **Defender:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - **Not:** Is the same as The root scope
      - **Any one of:**
        - **Attacker:**
          - **For any neighboring country where:**
            - Is the same as The root scope
        - **Defender:**
          - **For any neighboring country where:**
            - Is the same as The root scope
      - **If the following is true:**
        - Target "policyWar1" exists
      - **Then do:**
        - **Not:** Is the same as Target "policyWar1"
    - Remember this as target *"policyWar2"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at war
    - **For any country where:**
      - Is a normal country
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - Is at war with The previous scope
      - **For any war where:**
        - **If the following is true:**
          - Target "policyWar1" exists
        - **Then do:**
          - **Not:** Is the same as Target "policyWar1"
        - **If the following is true:**
          - Target "policyWar2" exists
        - **Then do:**
          - **Not:** Is the same as Target "policyWar2"
  - **Random War:**
    - **Where:**
      - **Attacker:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - **Not:** Is the same as The root scope
      - **Defender:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - **Not:** Is the same as The root scope
      - **Any one of:**
        - **Attacker:**
          - **For any neighboring country where:**
            - Is the same as The root scope
        - **Defender:**
          - **For any neighboring country where:**
            - Is the same as The root scope
      - **If the following is true:**
        - Target "policyWar1" exists
      - **Then do:**
        - **Not:** Is the same as Target "policyWar1"
      - **If the following is true:**
        - Target "policyWar2" exists
      - **Then do:**
        - **Not:** Is the same as Target "policyWar2"
    - Remember this as target *"policyWar3"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is at war
    - **For any country where:**
      - Is a normal country
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - Is at war with The previous scope
      - **For any war where:**
        - **If the following is true:**
          - Target "policyWar1" exists
        - **Then do:**
          - **Not:** Is the same as Target "policyWar1"
        - **If the following is true:**
          - Target "policyWar2" exists
        - **Then do:**
          - **Not:** Is the same as Target "policyWar2"
        - **If the following is true:**
          - Target "policyWar3" exists
        - **Then do:**
          - **Not:** Is the same as Target "policyWar3"
  - **Random War:**
    - **Where:**
      - **Attacker:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - **Not:** Is the same as The root scope
      - **Defender:**
        - Is a normal country
        - Is not an Assimilator
        - Is Undine Empire: **no**
        - **Not:** Is the same as The root scope
      - **Any one of:**
        - **Attacker:**
          - **For any neighboring country where:**
            - Is the same as The root scope
        - **Defender:**
          - **For any neighboring country where:**
            - Is the same as The root scope
      - **If the following is true:**
        - Target "policyWar1" exists
      - **Then do:**
        - **Not:** Is the same as Target "policyWar1"
      - **If the following is true:**
        - Target "policyWar2" exists
      - **Then do:**
        - **Not:** Is the same as Target "policyWar2"
      - **If the following is true:**
        - Target "policyWar3" exists
      - **Then do:**
        - **Not:** Is the same as Target "policyWar3"
    - Remember this as target *"policyWar4"*

## Options (5)

1. \[policyWar1.GetName\].
2. \[policyWar2.GetName\].
3. \[policyWar3.GetName\].
4. \[policyWar4.GetName\].
5. Revised List.

## Option 1 of 5: \[policyWar1.GetName\].

Button text key: `STH_policy.40.a`

### Shows if

The option is only shown if:

- Target "policyWar1" exists

### Effects

- Set country flag *"policy_peace_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "policyWar1.attacker":**
    - Trigger event [STH_policy.41](https://www.stnewhorizons.org/ai/events/STH_policy.41.md)

### Triggers events

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)

### Flags set

`policy_peace_cooldown`

## Option 2 of 5: \[policyWar2.GetName\].

Button text key: `STH_policy.40.b`

### Shows if

The option is only shown if:

- Target "policyWar2" exists

### Effects

- Set country flag *"policy_peace_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "policyWar2.attacker":**
    - Trigger event [STH_policy.41](https://www.stnewhorizons.org/ai/events/STH_policy.41.md)

### Triggers events

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)

### Flags set

`policy_peace_cooldown`

## Option 3 of 5: \[policyWar3.GetName\].

Button text key: `STH_policy.40.c`

### Shows if

The option is only shown if:

- Target "policyWar3" exists

### Effects

- Set country flag *"policy_peace_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "policyWar3.attacker":**
    - Trigger event [STH_policy.41](https://www.stnewhorizons.org/ai/events/STH_policy.41.md)

### Triggers events

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)

### Flags set

`policy_peace_cooldown`

## Option 4 of 5: \[policyWar4.GetName\].

Button text key: `STH_policy.40.d`

### Shows if

The option is only shown if:

- Target "policyWar4" exists

### Effects

- Set country flag *"policy_peace_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "policyWar4.attacker":**
    - Trigger event [STH_policy.41](https://www.stnewhorizons.org/ai/events/STH_policy.41.md)

### Triggers events

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)

### Flags set

`policy_peace_cooldown`

## Option 5 of 5: Revised List.

Button text key: `STH_policy.40.e`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (1)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 4 "Negotiate a Ceasefire."

## Triggers (1)

Events this event fires:

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`) - from option 1, option 2, option 3, option 4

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
- depth 10: [Peacekeeping](https://www.stnewhorizons.org/ai/events/STH_policy.40.md) (`STH_policy.40`) <- **this event**

## Flags set by this event

`policy_peace_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
