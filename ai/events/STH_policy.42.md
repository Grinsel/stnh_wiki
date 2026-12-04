# End the War!

- **Type:** Event
- **ID:** `STH_policy.42`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.42](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** End the War! (text key `STH_policy.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

The ongoing \[Root.From.GetName\] cannot continue, the cost of the war is too high and spreads out across worlds outside of your own. We have convinced \[Root.From.attacker.GetName\] to lay down their weapons, we now ask that you put your weapons aside and end this conflict.

## Options (2)

1. The war must end.
2. They must pay for what they have done.

## Option 1 of 2: The war must end.

Button text key: `STH_policy.42.a`

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.45](https://www.stnewhorizons.org/ai/events/STH_policy.45.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`
- **+20 priority**
- **+40 priority**
- **+20 priority**
- **+40 priority**

### Triggers events

- [Ceasefire Comes into Effect](https://www.stnewhorizons.org/ai/events/STH_policy.45.md) (`STH_policy.45`)

## Option 2 of 2: They must pay for what they have done.

Button text key: `STH_policy.42.b`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.47](https://www.stnewhorizons.org/ai/events/STH_policy.47.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+20 priority**
- **+40 priority**
- **+20 priority**
- **+40 priority**

### Triggers events

- [War will continue](https://www.stnewhorizons.org/ai/events/STH_policy.47.md) (`STH_policy.47`)

## Triggered By (1)

Events that fire this event:

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`) - via option 1 "We have no choice but to accept."

## Triggers (2)

Events this event fires:

- [Ceasefire Comes into Effect](https://www.stnewhorizons.org/ai/events/STH_policy.45.md) (`STH_policy.45`) - from option 1
- [War will continue](https://www.stnewhorizons.org/ai/events/STH_policy.47.md) (`STH_policy.47`) - from option 2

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
- depth 12: [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.42.md) (`STH_policy.42`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
