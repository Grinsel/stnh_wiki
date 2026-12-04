# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.10`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_4` ([image](https://www.stnewhorizons.org/pictures/spaceSeed4.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

The air on the bridge is thin and the last bit of air in the room Captain \[Root.GetLeaderName\] begins to record a message to Starfleet Command.

'They have my ship, discarding their own worthless vessel. Only moments of air left on the Bridge now. Commendations recommended for Communications Officer, Technicians First Class Thule and Harrison, Lieutenant Spinelli and, of course, the Science Officer. I take full responsibility. I take full...'

The Captain passes out mid-sentence.

The senior staff are awake again, and listening to a speech at gunpoint. Khan tells the senior staff that it is pointless to resist him and that they should join him. When none do so, he turns on the view screen to the medical decompression chamber. Inside is Captain \[Root.GetLeaderName\], gasping for air. Khan offers a choice, join him and he will spare the Captain's life. Lieutenant McGivers asks to be excused, Khan agrees and she leaves. Khan turns his attention back to the view screen and watches the pressure gauge drop and then the view screen cuts out.

## Options (1)

1. What happened?

## Option 1 of 1: What happened?

Button text key: `STH_space_seed_event.10.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.101](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`)

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`) - via option 2 "Negative."

## Triggers (1)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.101.md) (`STH_space_seed_event.101`) - from option 1

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.10.md) (`STH_space_seed_event.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
