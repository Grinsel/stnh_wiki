# Unknown Vessel

- **Type:** Event
- **ID:** `STH_space_seed_event.2001`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.2001](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.2001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Unknown Vessel (text key `STH_space_seed_event.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

'Captain's log, supplemental. A full hour has elapsed since interception of the strange vessel. Our presence alongside is still being completely ignored. Although our sensors continue to show signs of equipment and life aboard, there has been no indication of danger to us.'

Over the intercom, the Captain orders the weapons department to maintain battle stations and all other decks to standby alert. The Medical Officer arrives on the bridge and informs the Captain that he is picking up life signs on the vessel, very faint and very slow. Sensors indicate sixty to seventy bodies.

The Science Officer informs the Captain that the hull of the vessel is pitted with micro-meteor impacts but intact.

Captain \[Root.GetLeaderName\] turns to the helmsman and has him rig the \[Root.GetFleetName\] for tractor beam.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"STH_space_seed_McGarry"*

## Options (1)

1. Prepare to beam aboard.

## Option 1 of 1: Prepare to beam aboard.

Button text key: `STH_space_seed_event.1001.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.2002](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2002.md) after 2 days

### Triggers events

- [SS L. McGarry](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2002.md) (`STH_space_seed_event.2002`)

## Triggered By (1)

Events that fire this event:

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2000.md) (`STH_space_seed_event.2000`) - via option 2 "Come alongside of the vessel."

## Triggers (1)

Events this event fires:

- [SS L. McGarry](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2002.md) (`STH_space_seed_event.2002`) - from option 1

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2.md) (`STH_space_seed_event.2`)
- depth 2: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2000.md) (`STH_space_seed_event.2000`)
- depth 3: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.2001.md) (`STH_space_seed_event.2001`) <- **this event**

## Flags set by this event

`STH_space_seed_McGarry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
