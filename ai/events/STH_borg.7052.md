# \[This.GetName\] Destroyed

- **Type:** Event
- **ID:** `STH_borg.7052`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7052](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7052)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** \[This.GetName\] Destroyed (text key `STH_borg.7052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip2` ([image](https://www.stnewhorizons.org/pictures/assimilation2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The organic crew have resisted our attempts to gain control over the assimilation target and have terminated the existence of the vessel, crew and all drones onboard.

## Trigger Conditions

The event can only fire if:

- Ship flag *"borg_invaded_ship"* is set

## Options (1)

1. Resistance is irrelevant.

## Option 1 of 1: Resistance is irrelevant.

Button text key: `STH_borg.7052.a`

### Effects

- Destroy Ship: This

## Triggered By (1)

Events that fire this event:

- [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`) - via option 1 "Engage Assimilation Directive."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md)
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`)
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`)
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
