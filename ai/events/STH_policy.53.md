# War Support Accepted

- **Type:** Event
- **ID:** `STH_policy.53`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.53](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** War Support Accepted (text key `STH_policy.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

We hear your call for aid and the armies of \[Root.GetName\] will fly to your aid and together we shall be victorious!

## Options (1)

1. Thank you noble allies.

## Option 1 of 1: Thank you noble allies.

Button text key: `STH_policy.53.a`

### Effects

- **The source:**
  - Set country flag *"playerWarJoiner"* (10 days)
  - **Join War On Side:**
    - War: Event Target:PlayerWar
    - Side: Root
- **For every country:**
  - **Where:**
    - Is at war with The root scope
  - Trigger event [STH_policy.54](https://www.stnewhorizons.org/ai/events/STH_policy.54.md) after 2 days

### Triggers events

- [New Party joins the war!](https://www.stnewhorizons.org/ai/events/STH_policy.54.md) (`STH_policy.54`)

### Flags set

`playerWarJoiner`

## Triggered By (1)

Events that fire this event:

- [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`) - via option 1 "We shall join you in battle."

## Triggers (1)

Events this event fires:

- [New Party joins the war!](https://www.stnewhorizons.org/ai/events/STH_policy.54.md) (`STH_policy.54`) - from option 1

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
- depth 10: [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.50.md) (`STH_policy.50`)
- depth 11: [War Support](https://www.stnewhorizons.org/ai/events/STH_policy.51.md) (`STH_policy.51`)
- depth 12: [War Support Accepted](https://www.stnewhorizons.org/ai/events/STH_policy.53.md) (`STH_policy.53`) <- **this event**

## Flags set by this event

`playerWarJoiner`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
