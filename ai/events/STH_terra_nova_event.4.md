# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.4`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_2` ([image](https://www.stnewhorizons.org/pictures/terraNova2.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

After hours of searching the ruins of the settlement, Captain \[Root.GetLeaderName\] detects a lifeform on \[leader.GetHerHis\] tricorder. Pursuing the lifesign \[leader.GetSheHe\] follows it to a nearby cave system.

The Security Officer takes point and proceeds into the opening. Proceeding deeper beneath the surface, both officers are ambushed by the inhabitants of the cave. Scaring back the primitive attackers with warning shots, they head back to the entrance.

Moments before the mouth of the cave, the Security Officer is struck by a flint spear and incapacitated. \[Root.GetLeaderName\] narrowly escapes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (1)

1. Who were they?

## Option 1 of 1: Who were they?

Button text key: `STH_terra_nova_event.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terra_nova_event.401](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) after 15 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`)

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`) - via option 1 "Continue the search."

## Triggers (1)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
