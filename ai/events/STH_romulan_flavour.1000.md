# Latrunculo

- **Type:** Event
- **ID:** `STH_romulan_flavour.1000`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1000](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Latrunculo (text key `STH_romulan_flavour.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_latrunculo1` ([image](https://www.stnewhorizons.org/pictures/latrunculo1.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

The game of Latrunculo is considered an effective test of a \[Root.GetCaptainTitle\]'s strategic thinking. As such, it has come to be played frequently between friends and rivals alike within the fleet.

Following a period of relative calm, \[romulanLeader1.GetName\] of the \[romulanLeaderFleet1.GetName\] has challenged \[romulanLeader2.GetName\] of the \[romulanLeaderFleet2.GetName\] to a match.

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**
- **For any owned fleet where:**
  - The leader exists
  - Is Fleet Idle: **yes**
  - **The leader:**
    - **The species:**
      - Species class is **Humanoid**
  - **The root scope:**
    - **For any owned fleet where:**
      - The leader exists
      - **Not:** Is the same as Two scopes back
      - Is Fleet Idle: **yes**
      - **The star system:**
        - Is the same as Three scopes back -> The star system

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - The leader exists
    - Is Fleet Idle: **yes**
    - **The leader:**
      - **The species:**
        - Species class is **Humanoid**
    - **The root scope:**
      - **For any owned fleet where:**
        - The leader exists
        - **Not:** Is the same as Two scopes back
        - Is Fleet Idle: **yes**
        - **The star system:**
          - Is the same as Three scopes back -> The star system
  - Remember this as target *"romulanLeaderFleet1"*
  - **The leader:**
    - Remember this as target *"romulanLeader1"*
    - **Set Timed Leader Flag:**
      - Flag: RecentLatrunculo
      - `years = 25`
- **Pick a random owned fleet:**
  - **Where:**
    - The leader exists
    - Target "romulanLeaderFleet1" exists
    - **Not:** Is the same as Target "romulanLeaderFleet1"
    - Is Fleet Idle: **yes**
    - **The star system:**
      - Is the same as Target "romulanLeaderFleet1.solar system"
  - Remember this as target *"romulanLeaderFleet2"*
  - **The leader:**
    - Remember this as target *"romulanLeader2"*
    - **Set Timed Leader Flag:**
      - Flag: RecentLatrunculo
      - `years = 25`

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_romulan_flavour.1000.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader1":**
          - Has Total Skill: more than 2
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader1":**
          - Has Total Skill: more than 3
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader1":**
          - Has Total Skill: more than 4
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader1":**
          - Has trait **Latrunculo Master**
      - **Randomly choose one of:**
        - **0:**
          - **Modifier:**
            - `add = 10`
            - **Target "romulanLeader1":**
              - **Not:** Has trait **Adaptable**
          - Trigger event [STH_romulan_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) after 7 days
        - **0:**
          - **Modifier:**
            - `add = 10`
            - **Target "romulanLeader1":**
              - **Not:** Has trait **Latrunculo Master**
          - Trigger event [STH_romulan_flavour.1002](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) after 7 days
        - **10:**
          - Trigger event [STH_romulan_flavour.1003](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) after 7 days
    - **10:**
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader2":**
          - Has Total Skill: more than 2
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader2":**
          - Has Total Skill: more than 3
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader2":**
          - Has Total Skill: more than 4
      - **Modifier:**
        - `add = 10`
        - **Target "romulanLeader2":**
          - Has trait **Latrunculo Master**
      - **Randomly choose one of:**
        - **0:**
          - **Modifier:**
            - `add = 10`
            - **Target "romulanLeader2":**
              - **Not:** Has trait **Adaptable**
          - Trigger event [STH_romulan_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) after 7 days
        - **0:**
          - **Modifier:**
            - `add = 10`
            - **Target "romulanLeader2":**
              - **Not:** Has trait **Latrunculo Master**
          - Trigger event [STH_romulan_flavour.1002](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) after 7 days
        - **10:**
          - Trigger event [STH_romulan_flavour.1003](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) after 7 days
    - **10:**
      - **Modifier:**
        - `add = 50`
        - **Target "romulanLeader1":**
          - Has trait **Latrunculo Master**
        - **Target "romulanLeader2":**
          - Has trait **Latrunculo Master**
      - Trigger event [STH_romulan_flavour.1004](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) after 7 days

### Triggers events

- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) (`STH_romulan_flavour.1001`)
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`)
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`)
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`)

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) (`STH_romulan_flavour.1001`) - from option 1
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`) - from option 1
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`) - from option 1
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md)
- depth 1: [The Wait](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.100.md) (`STH_romulan_flavour.100`)
- depth 1: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) (`STH_romulan_flavour.1000`) <- **this event**
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) (`STH_romulan_flavour.1001`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`)

## Flags set by this event

`recentLatrunculo`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
