# Establish a Truce

- **Type:** Event
- **ID:** `STH_policy.60`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.60](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Establish a Truce (text key `STH_policy.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

We should establish a truce with one of our powerful and dangerous neighbours to secure our borders and prevent an attack. By reaching out to their envoys we can ask if they will be open to peace talks.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"playerTruceCountry"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is independent
    - **Not:** Has Truce: Root
  - Remember this as target *"playerTruceCountry_rival1"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is independent
    - **Not:** Has Truce: Root
    - **If the following is true:**
      - Target "playerTruceCountry rival1" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerTruceCountry rival1"
  - Remember this as target *"playerTruceCountry_rival2"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is independent
    - **Not:** Has Truce: Root
    - **If the following is true:**
      - Target "playerTruceCountry rival1" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerTruceCountry rival1"
    - **If the following is true:**
      - Target "playerTruceCountry rival2" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerTruceCountry rival2"
  - Remember this as target *"playerTruceCountry_rival3"*
- **Random Neighbor Country:**
  - **Where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - Is independent
    - **Not:** Has Truce: Root
    - **If the following is true:**
      - Target "playerTruceCountry rival1" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerTruceCountry rival1"
    - **If the following is true:**
      - Target "playerTruceCountry rival2" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerTruceCountry rival2"
    - **If the following is true:**
      - Target "playerTruceCountry rival3" exists
    - **Then do:**
      - **Not:** Is the same as Target "playerTruceCountry rival3"
  - Remember this as target *"playerTruceCountry_rival4"*

## Options (6)

1. Reach out to \[playerTruceCountry_rival1.GetName\].
2. Reach out to \[playerTruceCountry_rival2.GetName\].
3. Reach out to \[playerTruceCountry_rival3.GetName\].
4. Reach out to \[playerTruceCountry_rival4.GetName\].
5. Refresh List.
6. Revised List.

## Option 1 of 6: Reach out to \[playerTruceCountry_rival1.GetName\].

Button text key: `STH_policy.60.a`

### Shows if

The option is only shown if:

- Target "playerTruceCountry rival1" exists

### Effects

- Set country flag *"policy_truce_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerTruceCountry rival1":**
    - Set country flag *"playerTruceCountry_rival_selected"* (180 days)
    - Remember this as target *"playerTruceCountry2"*
    - Trigger event [STH_policy.61](https://www.stnewhorizons.org/ai/events/STH_policy.61.md)

### Triggers events

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`)

### Flags set

`playerTruceCountry_rival_selected`, `policy_truce_cooldown`

## Option 2 of 6: Reach out to \[playerTruceCountry_rival2.GetName\].

Button text key: `STH_policy.60.b`

### Shows if

The option is only shown if:

- Target "playerTruceCountry rival2" exists

### Effects

- Set country flag *"policy_truce_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerTruceCountry rival2":**
    - Set country flag *"playerTruceCountry_rival_selected"* (180 days)
    - Remember this as target *"playerTruceCountry2"*
    - Trigger event [STH_policy.61](https://www.stnewhorizons.org/ai/events/STH_policy.61.md)

### Triggers events

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`)

### Flags set

`playerTruceCountry_rival_selected`, `policy_truce_cooldown`

## Option 3 of 6: Reach out to \[playerTruceCountry_rival3.GetName\].

Button text key: `STH_policy.60.c`

### Shows if

The option is only shown if:

- Target "playerTruceCountry rival3" exists

### Effects

- Set country flag *"policy_truce_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerTruceCountry rival3":**
    - Set country flag *"playerTruceCountry_rival_selected"* (180 days)
    - Remember this as target *"playerTruceCountry2"*
    - Trigger event [STH_policy.61](https://www.stnewhorizons.org/ai/events/STH_policy.61.md)

### Triggers events

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`)

### Flags set

`playerTruceCountry_rival_selected`, `policy_truce_cooldown`

## Option 4 of 6: Reach out to \[playerTruceCountry_rival4.GetName\].

Button text key: `STH_policy.60.d`

### Shows if

The option is only shown if:

- Target "playerTruceCountry rival4" exists

### Effects

- Set country flag *"policy_truce_cooldown"* (360 days)
- ***Behind the scenes:***
  - **Target "playerTruceCountry rival4":**
    - Set country flag *"playerTruceCountry_rival_selected"* (180 days)
    - Remember this as target *"playerTruceCountry2"*
    - Trigger event [STH_policy.61](https://www.stnewhorizons.org/ai/events/STH_policy.61.md)

### Triggers events

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`)

### Flags set

`playerTruceCountry_rival_selected`, `policy_truce_cooldown`

## Option 5 of 6: Refresh List.

Button text key: `STH_policy.60.e`

### Effects

- Trigger event [STH_policy.60](https://www.stnewhorizons.org/ai/events/STH_policy.60.md)

### Triggers events

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`)

## Option 6 of 6: Revised List.

Button text key: `STH_policy.40.e`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered By (2)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 6 "Establish a Truce."
- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`) - via option 5 "Refresh List."

## Triggers (2)

Events this event fires:

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`) - from option 5
- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`) - from option 1, option 2, option 3, option 4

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
- depth 10: [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`) <- **this event**

## Flags set by this event

`playerTruceCountry_rival_selected`, `policy_truce_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
