# Sometimes it takes courage to try

- **Type:** Event
- **ID:** `STH_galactic_features.3042`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3042](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3042)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Sometimes it takes courage to try (text key `STH_galactic_features.3042.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_battle` ([image](https://www.stnewhorizons.org/pictures/nexus_battle.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Returning to the scene of their previous defeat \[veridian_ship_leader.GetName\] and \[leader_stuck_in_nexus.GetName\] take on the mad doctor together with one taking on Soran, and the other attempting to reach the launch pad.

It's time to make a difference.

## Description variant 2 of 2

Despite taking on Soran solo, \[veridian_ship_leader.GetName\] attempt to learn from the mistakes they made last time, it is the only chance the those living in this system has.

It's time to make a difference.

## Options (2)

1. Take the Doctor on together.
2. Attempt to stop the Doctor.

## Option 1 of 2: Take the Doctor on together.

Button text key: `STH_galactic_features.3042.a`

### Shows if

The option is only shown if:

- Country flag *"generations_nexus_partner"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 1.5`
        - **For any owned leader where:**
          - Leader flag *"veridian_ship_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_galactic_features.3043](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) after 3 days
    - **20:**
      - **Modifier:**
        - `factor = 2`
        - **For any owned leader where:**
          - Leader flag *"old_hero_back_from_nexus"* is set
          - Is Hero: **yes**
      - Trigger event [STH_galactic_features.3044](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) after 3 days
    - **10:**
      - Trigger event [STH_galactic_features.3045](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) after 3 days

### Triggers events

- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) (`STH_galactic_features.3043`)
- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) (`STH_galactic_features.3044`)
- [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`)

## Option 2 of 2: Attempt to stop the Doctor.

Button text key: `STH_galactic_features.3042.b`

### Shows if

The option is only shown if:

- Country flag *"generations_nexus_solo"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_galactic_features.3043](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) after 3 days
    - **20:**
      - Trigger event [STH_galactic_features.3044](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) after 3 days
    - **40:**
      - Trigger event [STH_galactic_features.3045](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) after 3 days

### Triggers events

- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) (`STH_galactic_features.3043`)
- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) (`STH_galactic_features.3044`)
- [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`)

## Triggered By (2)

Events that fire this event:

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`) - via option 2 "Break free of its hold."
- [Who am I to argue with history?](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3041.md) (`STH_galactic_features.3041`) - via option 1 "Bring them with you.", option 2 "Leave them in peace."

## Triggers (3)

Events this event fires:

- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) (`STH_galactic_features.3043`) - from option 1, option 2
- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) (`STH_galactic_features.3044`) - from option 1, option 2
- [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)
- depth 6: [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
