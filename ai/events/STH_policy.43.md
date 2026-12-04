# No Ceasefire

- **Type:** Event
- **ID:** `STH_policy.43`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.43](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** No Ceasefire (text key `STH_policy.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase_one` ([image](https://www.stnewhorizons.org/pictures/starbase_one.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Unfortunately, \[From.Attacker.GetName\] has not responded well to our demand to call a ceasefire and the bloodshed is set to continue. We can join the defenders directly, or prepare a separate intervention war of our own.

## Options (2)

1. We join the war on the side of the defenders.
2. Prepare a separate intervention war.

## Option 1 of 2: We join the war on the side of the defenders.

Button text key: `STH_policy.43.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Every War Participant:**
      - Trigger event [STH_policy.48](https://www.stnewhorizons.org/ai/events/STH_policy.48.md)
  - Apply opinion modifier *"opinion_failed_conference"* towards The root scope -> The source -> Attacker
  - **Join War On Side:**
    - War: From
    - Side: Defenders
  - Trigger event [STH_policy.49](https://www.stnewhorizons.org/ai/events/STH_policy.49.md) after 2 days

### Triggers events

- [The War continues](https://www.stnewhorizons.org/ai/events/STH_policy.48.md) (`STH_policy.48`)
- [`STH_policy.49`](https://www.stnewhorizons.org/ai/events/STH_policy.49.md)

## Option 2 of 2: Prepare a separate intervention war.

Button text key: `STH_policy.43.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Every War Participant:**
      - Trigger event [STH_policy.44](https://www.stnewhorizons.org/ai/events/STH_policy.44.md)
  - Apply opinion modifier *"opinion_failed_conference"* towards The root scope -> The source -> Attacker
  - **Add Casus Belli:**
    - Type: Cb Ally Defence
    - Who: Root.From.Attacker
    - `days = 360`

### Triggers events

- [No Ceasefire](https://www.stnewhorizons.org/ai/events/STH_policy.44.md) (`STH_policy.44`)

## Triggered By (1)

Events that fire this event:

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`) - via option 2 "Stay out of our affairs!"

## Triggers (3)

Events this event fires:

- [No Ceasefire](https://www.stnewhorizons.org/ai/events/STH_policy.44.md) (`STH_policy.44`) - from option 2
- [The War continues](https://www.stnewhorizons.org/ai/events/STH_policy.48.md) (`STH_policy.48`) - from option 1
- [`STH_policy.49`](https://www.stnewhorizons.org/ai/events/STH_policy.49.md) - from option 1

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Peacekeeping](https://www.stnewhorizons.org/ai/events/STH_policy.40.md) (`STH_policy.40`)
- depth 11: [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)
- depth 12: [No Ceasefire](https://www.stnewhorizons.org/ai/events/STH_policy.43.md) (`STH_policy.43`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
