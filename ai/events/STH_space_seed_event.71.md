# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.71`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.71](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.71)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

Captain \[Root.GetLeaderName\] heads to medical to talk with the person from the SS Botany Bay. Upon entering medical \[leader.GetSheHe\] consults with the Chief Medical Officer and then begins to talk with the mysterious man. After pleasantries are exchanged the mysterious man only gives one name.

Khan.

A short question period follows and Khan indicates that he is tired. Khan requests something to read during his convalescence and Captain \[Root.GetLeaderName\] agrees, commenting that he has two-hundred years of catching up to do. Captain \[Root.GetLeaderName\] bids Khan farewell and leaves.

The next day Khan is invited to dinner with the senior staff. The Captain and senior staff are in Dress uniforms and begin to seat themselves around the dinner table. As the dinner finishes the First Officer turns to Khan and begins to engage him in a bit of lively discussion. As the conversation continues Khan turns to the Captain and states that \[leader.GetSheHe\] is an excellent tactician, letting \[leader.GetHerHis\] First Officer attack him while \[leader.GetSheHe\] sits back and looks for weakness. Captain \[Root.GetLeaderName\] rebuts Khan's claim.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (1)

1. Troublesome.

## Option 1 of 1: Troublesome.

Button text key: `STH_space_seed_event.71.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.72](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`) - via option 1 "Intriguing."

## Triggers (1)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`) - from option 1

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
