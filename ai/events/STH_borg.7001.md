# Fleet compromised by Borg drones

- **Type:** Event
- **ID:** `STH_borg.7001`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7001](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7001)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Fleet compromised by Borg drones (text key `STH_borg.7001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip2` ([image](https://www.stnewhorizons.org/pictures/assimilation2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The \[borg_invaded_fleet.GetName\] is collapsing into chaos now that the Borg have adapted to the last of its weapons. We are receiving reports of Borg drones on nearly all remaining ships. Security teams are attempting to repel the invaders, but should they be defeated it is likely we will lose the fleet to the Collective.

## Trigger Conditions

The event can only fire if:

- Fleet flag *"borg_invaded_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"borg_invaded_fleet"* is set
    - Remember this as target *"borg_invaded_fleet"*

## Options (1)

1. It is a dark day for the \[Owner.GetName\].

## Option 1 of 1: It is a dark day for the \[Owner.GetName\].

Button text key: `STH_borg.7001.b`

### Effects

- **The source:**
  - Trigger event [STH_borg.7006](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) after 1 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_borg.7002](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) after 10 days
    - **50:**
      - Trigger event [STH_borg.7004](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) after 10 days
    - **25:**
      - Trigger event [STH_borg.7005](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) after 10 days

### Triggers events

- [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`)
- [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`)
- [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`)
- [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)

## Triggers (4)

Events this event fires:

- [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`) - from option 1
- [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`) - from option 1
- [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`) - from option 1
- [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`) <- **this event**
- depth 1: [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`)
- depth 1: [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`)
- depth 1: [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`)
- depth 1: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)
- depth 2: [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md)
- depth 2: [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`)
- depth 2: [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- depth 2: [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`)
- depth 3: [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
