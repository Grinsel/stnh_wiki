# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1060`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1060](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

By engaging in deep contemplation, we may gain insight that eludes the day to day clarity of the Link.

## Options (2)

1. Excellent.
2. Back.

## Option 1 of 2: Excellent.

Button text key: `STH_dominion_flavour.1060.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- Medium Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_dominion_flavour.1061](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1061.md) after 70 days (random delay up to 14 days)
    - **10:**
      - Trigger event [STH_dominion_flavour.1062](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1062.md) after 70 days (random delay up to 14 days)
    - **10:**
      - Trigger event [STH_dominion_flavour.1063](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1063.md) after 70 days (random delay up to 14 days)
    - **10:**
      - Trigger event [STH_dominion_flavour.1064](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1064.md) after 70 days (random delay up to 14 days)
    - **10:**
      - Trigger event [STH_dominion_flavour.1065](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1065.md) after 70 days (random delay up to 14 days)
    - **10:**
      - Trigger event [STH_dominion_flavour.1066](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1066.md) after 70 days (random delay up to 14 days)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1061.md) (`STH_dominion_flavour.1061`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1062.md) (`STH_dominion_flavour.1062`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1063.md) (`STH_dominion_flavour.1063`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1064.md) (`STH_dominion_flavour.1064`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1065.md) (`STH_dominion_flavour.1065`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1066.md) (`STH_dominion_flavour.1066`)

## Option 2 of 2: Back.

Button text key: `STH_dominion_flavour.1060.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 4 "Engage in Contemplations."

## Triggers (7)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 2
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1061.md) (`STH_dominion_flavour.1061`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1062.md) (`STH_dominion_flavour.1062`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1063.md) (`STH_dominion_flavour.1063`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1064.md) (`STH_dominion_flavour.1064`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1065.md) (`STH_dominion_flavour.1065`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1066.md) (`STH_dominion_flavour.1066`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1060.md) (`STH_dominion_flavour.1060`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
