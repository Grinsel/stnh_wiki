# Condemn a War

- **Type:** Event
- **ID:** `STH_policy.21`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.21](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Condemn a War (text key `STH_policy.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Our Intelligence services and Admirals have prepared a dossier covering the \[From.GetName\] - \[FromFrom.GetName\] war, with details on the origins, casualties and potential outcomes of the ongoing war.

Giving us a number of potential options.

## Options (4)

1. Condemn the \[From.GetName\].
2. Condemn the \[FromFrom.GetName\].
3. Condemn both the \[From.GetName\] and the \[FromFrom.GetName\].
4. Back.

## Option 1 of 4: Condemn the \[From.GetName\].

Button text key: `STH_policy.21.a`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- Has Influence: Amount: more than 25

### Shows if

The option is only shown if:

- The source exists
- The source's source exists

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- **The source's source:**
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope
- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_policy.22](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) after 7 days
  - **The source's source:**
    - Trigger event [STH_policy.23](https://www.stnewhorizons.org/ai/events/STH_policy.23.md) after 7 days

### Triggers events

- [War Condemnation](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) (`STH_policy.22`)
- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.23.md) (`STH_policy.23`)

## Option 2 of 4: Condemn the \[FromFrom.GetName\].

Button text key: `STH_policy.21.b`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- Has Influence: Amount: more than 25

### Shows if

The option is only shown if:

- The source exists
- The source's source exists

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope
- **The source's source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_policy.23](https://www.stnewhorizons.org/ai/events/STH_policy.23.md) after 7 days
  - **The source's source:**
    - Trigger event [STH_policy.22](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) after 7 days

### Triggers events

- [War Condemnation](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) (`STH_policy.22`)
- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.23.md) (`STH_policy.23`)

## Option 3 of 4: Condemn both the \[From.GetName\] and the \[FromFrom.GetName\].

Button text key: `STH_policy.21.c`

### Requires

The option can only be picked if:

- The source exists
- The source's source exists
- Has Influence: Amount: more than 50

### Shows if

The option is only shown if:

- The source exists
- The source's source exists

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- **The source's source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- Medium Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_policy.22](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) after 7 days
  - **The source's source:**
    - Trigger event [STH_policy.22](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) after 7 days

### Triggers events

- [War Condemnation](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) (`STH_policy.22`)

## Option 4 of 4: Back.

Button text key: `STH_policy.21.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.20](https://www.stnewhorizons.org/ai/events/STH_policy.20.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)

## Triggered By (1)

Events that fire this event:

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - via option 1 "Investigate the \[war1a.GetName\] - \[war1b.GetName\] war.", option 2 "Investigate the \[war2a.GetName\] - \[war2b.GetName\] war.", option 3 "Investigate the \[war3a.GetName\] - \[war3b.GetName\] war.", option 4 "Investigate the \[war4a.GetName\] - \[war4b.GetName\] war."

## Triggers (3)

Events this event fires:

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - from option 4
- [War Condemnation](https://www.stnewhorizons.org/ai/events/STH_policy.22.md) (`STH_policy.22`) - from option 1, option 2, option 3
- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.23.md) (`STH_policy.23`) - from option 1, option 2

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)
- depth 11: [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
