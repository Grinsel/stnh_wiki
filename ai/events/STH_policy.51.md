# War Support

- **Type:** Event
- **ID:** `STH_policy.51`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.51](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** War Support (text key `STH_policy.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we are willing to accept your offer to meet and discuss our ongoing hostilities, we agree to your location on \[poorRivalPlanet.GetName\] and will send an envoy to meet with your delegation.

## Options (2)

1. We shall join you in battle.
2. This is not our fight.

## Option 1 of 2: We shall join you in battle.

Button text key: `STH_policy.51.a`

### Effects

- Gain Influence -100, Unity -200
- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.53](https://www.stnewhorizons.org/ai/events/STH_policy.53.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`
- **+20 priority**
- **+40 priority**
- **+20 priority**
- **+40 priority**

### Triggers events

- [War Support Accepted](https://www.stnewhorizons.org/ai/events/STH_policy.53.md) (`STH_policy.53`)

## Option 2 of 2: This is not our fight.

Button text key: `STH_policy.51.b`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.52](https://www.stnewhorizons.org/ai/events/STH_policy.52.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+20 priority**
- **+40 priority**
- **+20 priority**
- **+40 priority**

### Triggers events

- [War Support Rejected](https://www.stnewhorizons.org/ai/events/STH_policy.52.md) (`STH_policy.52`)

## Triggered By (1)

Events that fire this event:

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.50.md) (`STH_policy.50`) - via option 1 "Contact \[playerWar_joiner_1.GetName\].", option 2 "Contact \[playerWar_joiner_2.GetName\].", option 3 "Contact \[playerWar_joiner_3.GetName\].", option 4 "Contact \[playerWar_joiner_4.GetName\]."

## Triggers (2)

Events this event fires:

- [War Support Rejected](https://www.stnewhorizons.org/ai/events/STH_policy.52.md) (`STH_policy.52`) - from option 2
- [War Support Accepted](https://www.stnewhorizons.org/ai/events/STH_policy.53.md) (`STH_policy.53`) - from option 1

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
- depth 10: [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.50.md) (`STH_policy.50`)
- depth 11: [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
