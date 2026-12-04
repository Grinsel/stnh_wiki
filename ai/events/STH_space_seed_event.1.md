# Unknown Vessel

- **Type:** Event
- **ID:** `STH_space_seed_event.1`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Unknown Vessel (text key `STH_space_seed_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

While in the vicinity of \[From.From.GetName\] Captain \[Root.GetLeaderName\] turns to the Science Officer and asks for his opinion about the origins of the vessel they are approaching fast. The Science Officer replies that the vessels origin is unknown, noting that it could hardly be an Earth ship. The Communication officer announces that she is receiving a signal, an old Morse code call signal! Captain \[Root.GetLeaderName\] turns to the Science Officer and comments about the ship not possibly being an Earth vessel.

The ship appears on screen and the Captain states that it is an old DY-500 class ship. The Science Officer postulates to the Captain suggesting it might be an older DY-100 ship, the last such vessel built was centuries ago, in the 1990s.

Captain \[Root.GetLeaderName\] has the ship go to full alert, not wanting to be caught off guard if the derelict vessel is being used by aliens.

## Options (2)

1. Leave it, it is to dangerous.
2. Come alongside of the vessel.

## Option 1 of 2: Leave it, it is to dangerous.

Button text key: `STH_space_seed_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.2](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) after 2 days

### Triggers events

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`)

## Option 2 of 2: Come alongside of the vessel.

Button text key: `STH_space_seed_event.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_space_seed_event.3](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) after 1 days
    - **25:**
      - Trigger event [STH_space_seed_event.6](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) after 1 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) (`STH_space_seed_event.6`)

## Triggers (3)

Events this event fires:

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`) - from option 1
- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`) - from option 2
- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) (`STH_space_seed_event.6`) - from option 2

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`) <- **this event**
- depth 1: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 1: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.6.md) (`STH_space_seed_event.6`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.8.md) (`STH_space_seed_event.8`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.9.md) (`STH_space_seed_event.9`)
- depth 8: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`)
- depth 9: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.11.md) (`STH_space_seed_event.11`)
- depth 9: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.12.md) (`STH_space_seed_event.12`)
- depth 9: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.13.md) (`STH_space_seed_event.13`)
- depth 10: [`STH_space_seed_event.14`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.14.md)
- depth 10: [`STH_space_seed_event.15`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.15.md)
- depth 10: [`STH_space_seed_event.16`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.16.md)
- depth 10: [`STH_space_seed_event.17`](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.17.md)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1000.md) (`STH_space_seed_event.1000`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2000.md) (`STH_space_seed_event.2000`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3000.md) (`STH_space_seed_event.3000`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.4000.md) (`STH_space_seed_event.4000`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5000.md) (`STH_space_seed_event.5000`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1001.md) (`STH_space_seed_event.1001`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) (`STH_space_seed_event.2001`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3001.md) (`STH_space_seed_event.3001`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.4001.md) (`STH_space_seed_event.4001`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5001.md) (`STH_space_seed_event.5001`)
- depth 4: [SS J. Bartlet](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1002.md) (`STH_space_seed_event.1002`)
- depth 4: [SS L. McGarry](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2002.md) (`STH_space_seed_event.2002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
