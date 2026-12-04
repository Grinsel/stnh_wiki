# Assimilation Attempt Failed

- **Type:** Event
- **ID:** `STH_borg.7008`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7008](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Assimilation Attempt Failed (text key `STH_borg.7008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Tactical drone numbers were insufficient, resulting in failure to assimilate the enemy fleet. Regroup and pursue targets.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

## Triggered By (2)

Events that fire this event:

- [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`) - via its own effects (not a specific option)
- [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`)
- depth 1: [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`)
- depth 1: [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`)
- depth 1: [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`)
- depth 1: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)
- depth 2: [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md)
- depth 2: [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`)
- depth 2: [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- depth 2: [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`) <- **this event**
- depth 3: [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
