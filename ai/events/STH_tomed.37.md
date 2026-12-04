# Treaty Rejected

- **Type:** Event
- **ID:** `STH_tomed.37`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.37](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Treaty Rejected (text key `STH_tomed.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

The Romulan delegations storms out of the meeting room, loudly declaring they will not sign this 'sham of a treaty'. It looks like all chances of signing the treaty have now been lost and the Alpha and Beta Quadrants must hold their breath and await an uncertain future.

## Options (1)

1. An uncertain future.

## Option 1 of 1: An uncertain future.

Button text key: `STH_tomed.37.a`

### Effects

- **Response text:** STH Tomed.34.A.Response
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_tomed.38](https://www.stnewhorizons.org/ai/events/STH_tomed.38.md) after 4 days (random delay up to 1 days)
    - **50:**
      - **Target "romulan star empire":**
        - Apply opinion modifier *"opinion_old_grievances"* towards Target "united federation of planets"

### Triggers events

- [`STH_tomed.38`](https://www.stnewhorizons.org/ai/events/STH_tomed.38.md)

## Triggered By (1)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`) - via option 2 "Reject Conditions."

## Triggers (1)

Events this event fires:

- [`STH_tomed.38`](https://www.stnewhorizons.org/ai/events/STH_tomed.38.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`)
- depth 13: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)
- depth 14: [Treaty Rejected](https://www.stnewhorizons.org/ai/events/STH_tomed.37.md) (`STH_tomed.37`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
