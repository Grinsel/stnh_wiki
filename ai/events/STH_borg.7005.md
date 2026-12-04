# \[borg_invaded_fleet.GetName\] ship destroyed

- **Type:** Event
- **ID:** `STH_borg.7005`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7005](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7005)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** \[borg_invaded_fleet.GetName\] ship destroyed (text key `STH_borg.7005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Our fleet was able to partially defeat the Borg, but unfortunately the \[borg_invaded_fleet_ship.GetName\] was lost with all hands in the process. The remaining ships were able to rid themselves of the Borg incursion and escape the battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Ship under threat of assimilation"**
- Remove fleet flag *"borg_invaded_fleet"*
- Set Event Locked: **no**
- Trigger event [STH_borg.6155](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- **The source:**
  - Trigger event [STH_borg.7008](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md)
- **The fleet:**
  - **Pick a random owned ship:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
    - Remember this as target *"borg_invaded_fleet_ship"*
    - Set ship flag *"borg_invaded_fleet_ship"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +50 Add Experience
- **The fleet:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"borg_invaded_fleet_ship"* is set
    - Destroy Ship: This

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
- depth 1: [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`)
- depth 1: [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`) <- **this event**
- depth 1: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)
- depth 2: [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md)
- depth 2: [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`)
- depth 2: [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- depth 2: [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`)
- depth 3: [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`)

## Flags set by this event

`borg_invaded_fleet_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
