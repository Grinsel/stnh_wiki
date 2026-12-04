# Expedition Menu

- **Type:** Event
- **ID:** `STH_policy.80`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.80](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Expedition Menu (text key `STH_policy.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Greetings, this is where you can manage the ongoing expeditions and multi-year missions that are currently in progress.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Councilor Type: Head of Research
  - Remember this as target *"councilor_research"*

## Options (10)

1. Recall Expedition 1.
2. Recall Expedition 2.
3. Recall Expedition 3.
4. Recall Expedition 4.
5. Recall Gamma Quadrant Expedition 1.
6. Recall Gamma Quadrant Expedition 2.
7. Recall Gamma Quadrant Expedition 3.
8. Manage Lembatta Cluster Expedition.
9. Back
10. Exit

## Option 1 of 10: Recall Expedition 1.

Button text key: `STH_policy.80.a`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition: To Boldly Go

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_expedition_1.100](https://www.stnewhorizons.org/ai/events/STH_expedition_1.100.md)
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Three Year Mission 1: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_1.100.md) (`STH_expedition_1.100`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 2 of 10: Recall Expedition 2.

Button text key: `STH_policy.80.b`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition: To Boldly Go

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_expedition_2.200](https://www.stnewhorizons.org/ai/events/STH_expedition_2.200.md)
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Three Year Mission 2: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_2.200.md) (`STH_expedition_2.200`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 3 of 10: Recall Expedition 3.

Button text key: `STH_policy.80.c`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition: To Boldly Go

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_expedition_3.300](https://www.stnewhorizons.org/ai/events/STH_expedition_3.300.md)
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Three Year Mission 3: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_3.300.md) (`STH_expedition_3.300`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 4 of 10: Recall Expedition 4.

Button text key: `STH_policy.80.d`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Flagship Expedition: To Boldly Go

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_expedition_1.100](https://www.stnewhorizons.org/ai/events/STH_expedition_1.100.md)
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Three Year Mission 1: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_1.100.md) (`STH_expedition_1.100`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 5 of 10: Recall Gamma Quadrant Expedition 1.

Button text key: `STH_policy.80.e`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition to the Denkiri Arm.

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamma.402](https://www.stnewhorizons.org/ai/events/STH_gamma.402.md)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition to the Denkiri Arm.
    - Destroy Situation: This
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.402.md) (`STH_gamma.402`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 6 of 10: Recall Gamma Quadrant Expedition 2.

Button text key: `STH_policy.80.f`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition to the Obatta Cluster.

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamma.403](https://www.stnewhorizons.org/ai/events/STH_gamma.403.md)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition to the Obatta Cluster.
    - Destroy Situation: This
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.403.md) (`STH_gamma.403`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 7 of 10: Recall Gamma Quadrant Expedition 3.

Button text key: `STH_policy.80.g`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition to the Chamra Vortex.

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_gamma.404](https://www.stnewhorizons.org/ai/events/STH_gamma.404.md)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition to the Chamra Vortex.
    - Destroy Situation: This
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.404.md) (`STH_gamma.404`)
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 8 of 10: Manage Lembatta Cluster Expedition.

Button text key: `STH_policy.80.h`

### Shows if

The option is only shown if:

- **Any Situation:**
  - Is Situation Type: Expedition to the Lembatta Cluster

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.81](https://www.stnewhorizons.org/ai/events/STH_policy.81.md)

### Triggers events

- [Manage Lembatta Cluster Expedition](https://www.stnewhorizons.org/ai/events/STH_policy.81.md) (`STH_policy.81`)

## Option 9 of 10: Back

Button text key: `BACK`

### Effects

- Trigger event [STH_policy.999](https://www.stnewhorizons.org/ai/events/STH_policy.999.md)

### Triggers events

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)

## Option 10 of 10: Exit

Button text key: `EXIT`

## Triggered By (3)

Events that fire this event:

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - via option 1 "Recall Expedition 1.", option 2 "Recall Expedition 2.", option 3 "Recall Expedition 3.", option 4 "Recall Expedition 4.", option 5 "Recall Gamma Quadrant Expedition 1.", option 6 "Recall Gamma Quadrant Expedition 2.", option 7 "Recall Gamma Quadrant Expedition 3."
- [Manage Lembatta Cluster Expedition](https://www.stnewhorizons.org/ai/events/STH_policy.81.md) (`STH_policy.81`) - via option 13 "Back"
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 18 "Expeditions Menu.", option 19 "De-Assimilation Menu."

## Triggers (9)

Events this event fires:

- [Three Year Mission 1: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_1.100.md) (`STH_expedition_1.100`) - from option 1, option 4
- [Three Year Mission 2: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_2.200.md) (`STH_expedition_2.200`) - from option 2
- [Three Year Mission 3: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_3.300.md) (`STH_expedition_3.300`) - from option 3
- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.402.md) (`STH_gamma.402`) - from option 5
- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.403.md) (`STH_gamma.403`) - from option 6
- [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.404.md) (`STH_gamma.404`) - from option 7
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7
- [Manage Lembatta Cluster Expedition](https://www.stnewhorizons.org/ai/events/STH_policy.81.md) (`STH_policy.81`) - from option 8
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - from option 9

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
- depth 9: [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
