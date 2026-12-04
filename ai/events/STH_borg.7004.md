# Fleet repelled Borg invasion

- **Type:** Event
- **ID:** `STH_borg.7004`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7004](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7004)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Fleet repelled Borg invasion (text key `STH_borg.7004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle2` ([image](https://www.stnewhorizons.org/pictures/borgBattle2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

We are receiving a transmission from the \[borg_invaded_fleet.GetName\], it appears they were successful in repelling the Borg invasion of their ships. The Collective has suffered a mighty defeat today and a line has been drawn... this far and no further! With control re-established over the fleet it has been returned to full operational readiness. We may even be able to learn from some of the leftover Borg technology.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Ship under threat of assimilation"**
- Remove fleet flag *"borg_invaded_fleet"*
- Set Event Locked: **no**
- Trigger event [STH_borg.6155](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- **The source:**
  - Trigger event [STH_borg.7008](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md)

## Options (1)

1. A brave effort.

## Option 1 of 1: A brave effort.

Button text key: `STH_borg.7004.a`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +100 Add Experience

## Triggered By (1)

Events that fire this event:

- [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`) - via option 1 "It is a dark day for the \[Owner.GetName\]."

## Triggers (2)

Events this event fires:

- [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md) - from the event's own effects (not a specific option)
- [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`)
- depth 1: [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`)
- depth 1: [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`) <- **this event**
- depth 1: [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`)
- depth 1: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)
- depth 2: [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md)
- depth 2: [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`)
- depth 2: [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- depth 2: [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`)
- depth 3: [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
