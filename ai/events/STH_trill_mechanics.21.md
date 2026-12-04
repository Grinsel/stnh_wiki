# The Trill Joining

- **Type:** Event
- **ID:** `STH_trill_mechanics.21`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.21](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** The Trill Joining (text key `STH_trill_mechanics.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `trillsym_room` ([image](https://www.stnewhorizons.org/pictures/trillsym_room.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

The Trill Joining

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Humanoid**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Leader flag *"dax"* is set
      - Has trait **Joined Trill**
  - Remember this as target *"trill_host_recruit_1"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Humanoid**
    - Leader Class: Official
    - **None of these:**
      - Leader flag *"dax"* is set
      - Has trait **Joined Trill**
    - **Not all of these:**
      - Target "trill host recruit 1" exists
      - Is the same as Target "trill host recruit 1"
  - Remember this as target *"trill_host_recruit_2"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Humanoid**
    - Leader Class: Scientist
    - **None of these:**
      - Leader flag *"dax"* is set
      - Has trait **Joined Trill**
    - **Not all of these:**
      - Target "trill host recruit 1" exists
      - Is the same as Target "trill host recruit 1"
    - **Not all of these:**
      - Target "trill host recruit 2" exists
      - Is the same as Target "trill host recruit 2"
  - Remember this as target *"trill_host_recruit_3"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Humanoid**
    - Is Military Leader: **yes**
    - **None of these:**
      - Leader flag *"dax"* is set
      - Has trait **Joined Trill**
    - **Not all of these:**
      - Target "trill host recruit 1" exists
      - Is the same as Target "trill host recruit 1"
    - **Not all of these:**
      - Target "trill host recruit 2" exists
      - Is the same as Target "trill host recruit 2"
    - **Not all of these:**
      - Target "trill host recruit 3" exists
      - Is the same as Target "trill host recruit 3"
  - Remember this as target *"trill_host_recruit_4"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Humanoid**
    - **None of these:**
      - Leader flag *"dax"* is set
      - Has trait **Joined Trill**
    - **Not all of these:**
      - Target "trill host recruit 1" exists
      - Is the same as Target "trill host recruit 1"
    - **Not all of these:**
      - Target "trill host recruit 2" exists
      - Is the same as Target "trill host recruit 2"
    - **Not all of these:**
      - Target "trill host recruit 3" exists
      - Is the same as Target "trill host recruit 3"
    - **Not all of these:**
      - Target "trill host recruit 4" exists
      - Is the same as Target "trill host recruit 4"
  - Remember this as target *"trill_host_recruit_5"*

## Options (6)

1. \[trill_host_recruit_1.GetName\].
2. \[trill_host_recruit_2.GetName\].
3. \[trill_host_recruit_3.GetName\].
4. \[trill_host_recruit_4.GetName\].
5. \[trill_host_recruit_5.GetName\].
6. Abandon the Process.

## Option 1 of 6: \[trill_host_recruit_1.GetName\].

Button text key: `STH_trill_mechanics.21.a`

### Shows if

The option is only shown if:

- Target "trill host recruit 1" exists

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - Trigger event [STH_trill_mechanics.22](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md)
    - **98:**
      - Trigger event [STH_trill_mechanics.23](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md)

### Triggers events

- [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`)
- [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`)

## Option 2 of 6: \[trill_host_recruit_2.GetName\].

Button text key: `STH_trill_mechanics.21.b`

### Shows if

The option is only shown if:

- Target "trill host recruit 2" exists

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - Trigger event [STH_trill_mechanics.22](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md)
    - **98:**
      - Trigger event [STH_trill_mechanics.23](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md)

### Triggers events

- [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`)
- [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`)

## Option 3 of 6: \[trill_host_recruit_3.GetName\].

Button text key: `STH_trill_mechanics.21.c`

### Shows if

The option is only shown if:

- Target "trill host recruit 3" exists

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - Trigger event [STH_trill_mechanics.22](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md)
    - **98:**
      - Trigger event [STH_trill_mechanics.23](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md)

### Triggers events

- [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`)
- [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`)

## Option 4 of 6: \[trill_host_recruit_4.GetName\].

Button text key: `STH_trill_mechanics.21.d`

### Shows if

The option is only shown if:

- Target "trill host recruit 4" exists

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - Trigger event [STH_trill_mechanics.22](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md)
    - **98:**
      - Trigger event [STH_trill_mechanics.23](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md)

### Triggers events

- [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`)
- [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`)

## Option 5 of 6: \[trill_host_recruit_5.GetName\].

Button text key: `STH_trill_mechanics.21.e`

### Shows if

The option is only shown if:

- Target "trill host recruit 5" exists

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - Trigger event [STH_trill_mechanics.22](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md)
    - **98:**
      - Trigger event [STH_trill_mechanics.23](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md)

### Triggers events

- [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`)
- [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`)

## Option 6 of 6: Abandon the Process.

Button text key: `STH_trill_mechanics.21.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToTSC"*

## Triggered By (1)

Events that fire this event:

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`) - via option 1 "Select Symbiont \[trill_symbiont_recruit_1.GetName\].", option 2 "Select Symbiont \[trill_symbiont_recruit_2.GetName\].", option 3 "Select Symbion \[trill_symbiont_recruit_3.GetName\].", option 4 "Select Symbiont \[trill_symbiont_recruit_1.GetName\].", option 5 "Select Symbiont \[trill_symbiont_recruit_1.GetName\]."

## Triggers (2)

Events this event fires:

- [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`) - from option 1, option 2, option 3, option 4, option 5
- [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`)
- depth 11: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
