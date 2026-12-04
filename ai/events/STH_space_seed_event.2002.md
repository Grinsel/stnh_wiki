# SS L. McGarry

- **Type:** Event
- **ID:** `STH_space_seed_event.2002`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.2002](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.2002)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** SS L. McGarry (text key `STH_space_seed_event.2002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

The SS L. McGarry is a DY-500 colony ship, top speed of Warp 2.

While aboard, \[Root.GetLeaderName\] comes across the sleep chamber of the person who is presumed the Captain of the vessel. With the aid of Medical Officer and the Chief Engineering Officer, they are able to revive the sleeper and before long all of the L. McGarry's crew.

After discussing the time period in which they are now in, as well as the status of the galaxy as a whole, the crew decides to offer whatever help they can.

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_space_seed_event.2002.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 12`
    - `min = 150`
    - `max = 2000`
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 12`
    - `min = 150`
    - `max = 2000`

## Triggered By (4)

Events that fire this event:

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) (`STH_space_seed_event.2001`) - via option 1 "Prepare to beam aboard."
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3001.md) (`STH_space_seed_event.3001`) - via option 1 "Prepare to beam aboard."
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.4001.md) (`STH_space_seed_event.4001`) - via option 1 "Prepare to beam aboard."
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5001.md) (`STH_space_seed_event.5001`) - via option 1 "Prepare to beam aboard."

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2000.md) (`STH_space_seed_event.2000`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) (`STH_space_seed_event.2001`)
- depth 4: [SS L. McGarry](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2002.md) (`STH_space_seed_event.2002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
