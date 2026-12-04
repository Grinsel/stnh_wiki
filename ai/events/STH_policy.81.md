# Manage Lembatta Cluster Expedition

- **Type:** Event
- **ID:** `STH_policy.81`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.81](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Manage Lembatta Cluster Expedition (text key `STH_policy.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleetvoy_room` ([image](https://www.stnewhorizons.org/pictures/starfleetvoy_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Greetings sir, please find a summary of the ongoing activity within our expedition to the Lembatta Cluster, allowing you to add extra ships, remove ships or recall and end the expedition.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Cluster Gateway
  - Remember this as target *"lembatta_cluster_gateway"*
  - **The star system:**
    - Remember this as target *"lembatta_expedition_system"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"expedition_lembatta_star_cluster_leader_1"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_2"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_3"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_4"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_5"* is set
  - Remember this as target *"expo_leader"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_1"* is set
  - Remember this as target *"expedition_lembatta_star_cluster_fleet_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_2"* is set
  - Remember this as target *"expedition_lembatta_star_cluster_fleet_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_3"* is set
  - Remember this as target *"expedition_lembatta_star_cluster_fleet_3"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_4"* is set
  - Remember this as target *"expedition_lembatta_star_cluster_fleet_4"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_5"* is set
  - Remember this as target *"expedition_lembatta_star_cluster_fleet_5"*

## Options (14)

1. How many fleets are currently involved in the expedition?
2. How many fleets are currently involved in the expedition?
3. How many fleets are currently involved in the expedition?
4. How many fleets are currently involved in the expedition?
5. How many fleets are currently involved in the expedition?
6. How many fleets are currently involved in the expedition?
7. Send another fleet to the Cluster.
8. Withdraw \[expedition_lembatta_star_cluster_fleet_1.GetName\].
9. Withdraw \[expedition_lembatta_star_cluster_fleet_2.GetName\].
10. Withdraw \[expedition_lembatta_star_cluster_fleet_3.GetName\].
11. Withdraw \[expedition_lembatta_star_cluster_fleet_4.GetName\].
12. Withdraw \[expedition_lembatta_star_cluster_fleet_5.GetName\].
13. Back
14. Exit

## Option 1 of 14: How many fleets are currently involved in the expedition?

Button text key: `STH_policy.81.a`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = 0

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** There are no fleets involved in the expedition.

## Option 2 of 14: How many fleets are currently involved in the expedition?

Button text key: `STH_policy.81.a`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = 1

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** There is 1 fleet engaged in the expedition - the \[expedition_lembatta_star_cluster_fleet_1.GetName\], \[expedition_lembatta_star_cluster_fleet_2.GetName\], \[expedition_lembatta_star_cluster_fleet_3.GetName\], \[expedition_lembatta_star_cluster_fleet_4.GetName\] & \[expedition_lembatta_star_cluster_fleet_5.GetName\].

## Option 3 of 14: How many fleets are currently involved in the expedition?

Button text key: `STH_policy.81.a`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = 2

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** There are 2 fleets engaged in the expedition - the \[expedition_lembatta_star_cluster_fleet_1.GetName\], \[expedition_lembatta_star_cluster_fleet_2.GetName\], \[expedition_lembatta_star_cluster_fleet_3.GetName\], \[expedition_lembatta_star_cluster_fleet_4.GetName\] & \[expedition_lembatta_star_cluster_fleet_5.GetName\].

## Option 4 of 14: How many fleets are currently involved in the expedition?

Button text key: `STH_policy.81.a`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = 3

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** There are 3 fleets engaged in the expedition - the \[expedition_lembatta_star_cluster_fleet_1.GetName\], \[expedition_lembatta_star_cluster_fleet_2.GetName\], \[expedition_lembatta_star_cluster_fleet_3.GetName\], \[expedition_lembatta_star_cluster_fleet_4.GetName\] & \[expedition_lembatta_star_cluster_fleet_5.GetName\].

## Option 5 of 14: How many fleets are currently involved in the expedition?

Button text key: `STH_policy.81.a`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = 4

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** There are 5 fleets engaged in the expedition - the \[expedition_lembatta_star_cluster_fleet_1.GetName\], \[expedition_lembatta_star_cluster_fleet_2.GetName\], \[expedition_lembatta_star_cluster_fleet_3.GetName\], \[expedition_lembatta_star_cluster_fleet_4.GetName\] & \[expedition_lembatta_star_cluster_fleet_5.GetName\].

## Option 6 of 14: How many fleets are currently involved in the expedition?

Button text key: `STH_policy.81.a`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = 5

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** STH Policy.81.F.Response

## Option 7 of 14: Send another fleet to the Cluster.

Button text key: `STH_policy.81.h`

### Requires

The option can only be picked if:

- Set variable *"expedition_ship_count"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = expedition_ship_count
    value < 5
}
```

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition to the Lembatta Cluster

### Effects

- **Enable special project:**
  - Name: Lembatta Cluster Expedition
  - Location: Event Target:Lembatta Cluster Gateway
  - Owner: Root

## Option 8 of 14: Withdraw \[expedition_lembatta_star_cluster_fleet_1.GetName\].

Button text key: `STH_policy.81.i`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = \[object Object\]
- Target "expedition lembatta star cluster fleet 1" exists

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = expedition_ship_count
    value >= 1
}
```

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_1"* is set
  - Set Event Locked: **no**
  - Set Location: Root.Capital Scope
  - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_1"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remove leader flag *"expedition_lembatta_star_cluster_leader_1"*
      - Remove leader flag *"fleet_expedition_in_system:"*
      - *@event_target = true*
      - `lembatta_expedition_system = true`
      - Lose trait: **On an Expedition**
- ***Behind the scenes:***
  - Set variable *"expedition_ship_count"* = -1

## Option 9 of 14: Withdraw \[expedition_lembatta_star_cluster_fleet_2.GetName\].

Button text key: `STH_policy.81.j`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = \[object Object\]
- Target "expedition lembatta star cluster fleet 2" exists

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = expedition_ship_count
    value >= 1
}
```

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_2"* is set
  - Set Event Locked: **no**
  - Set Location: Root.Capital Scope
  - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_2"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remove leader flag *"expedition_lembatta_star_cluster_leader_2"*
      - Remove leader flag *"fleet_expedition_in_system:"*
      - *@event_target = true*
      - `lembatta_expedition_system = true`
      - Lose trait: **On an Expedition**
- ***Behind the scenes:***
  - Set variable *"expedition_ship_count"* = -1

## Option 10 of 14: Withdraw \[expedition_lembatta_star_cluster_fleet_3.GetName\].

Button text key: `STH_policy.81.k`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = \[object Object\]
- Target "expedition lembatta star cluster fleet 3" exists

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = expedition_ship_count
    value >= 1
}
```

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_3"* is set
  - Set Event Locked: **no**
  - Set Location: Root.Capital Scope
  - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_3"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remove leader flag *"expedition_lembatta_star_cluster_leader_3"*
      - Remove leader flag *"fleet_expedition_in_system:"*
      - *@event_target = true*
      - `lembatta_expedition_system = true`
      - Lose trait: **On an Expedition**
- ***Behind the scenes:***
  - Set variable *"expedition_ship_count"* = -1

## Option 11 of 14: Withdraw \[expedition_lembatta_star_cluster_fleet_4.GetName\].

Button text key: `STH_policy.81.l`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = \[object Object\]
- Target "expedition lembatta star cluster fleet 4" exists

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = expedition_ship_count
    value >= 1
}
```

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_4"* is set
  - Set Event Locked: **no**
  - Set Location: Root.Capital Scope
  - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_4"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remove leader flag *"expedition_lembatta_star_cluster_leader_4"*
      - Remove leader flag *"fleet_expedition_in_system:"*
      - *@event_target = true*
      - `lembatta_expedition_system = true`
      - Lose trait: **On an Expedition**
- ***Behind the scenes:***
  - Set variable *"expedition_ship_count"* = -1

## Option 12 of 14: Withdraw \[expedition_lembatta_star_cluster_fleet_5.GetName\].

Button text key: `STH_policy.81.m`

### Shows if

The option is only shown if:

- Set variable *"expedition_ship_count"* = \[object Object\]
- Target "expedition lembatta star cluster fleet 5" exists

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = expedition_ship_count
    value >= 1
}
```

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"expedition_lembatta_star_cluster_fleet_5"* is set
  - Set Event Locked: **no**
  - Set Location: Root.Capital Scope
  - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_5"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remove leader flag *"expedition_lembatta_star_cluster_leader_5"*
      - Remove leader flag *"fleet_expedition_in_system:"*
      - *@event_target = true*
      - `lembatta_expedition_system = true`
      - Lose trait: **On an Expedition**
- ***Behind the scenes:***
  - Set variable *"expedition_ship_count"* = -1

## Option 13 of 14: Back

Button text key: `BACK`

### Effects

- Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 14 of 14: Exit

Button text key: `EXIT`

## Triggered By (1)

Events that fire this event:

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - via option 8 "Manage Lembatta Cluster Expedition."

## Triggers (1)

Events this event fires:

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - from option 13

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
- depth 9: [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)
- depth 10: [Manage Lembatta Cluster Expedition](https://www.stnewhorizons.org/ai/events/STH_policy.81.md) (`STH_policy.81`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
