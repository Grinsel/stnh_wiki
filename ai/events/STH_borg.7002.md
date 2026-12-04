# \[borg_invaded_fleet.GetName\] has been lost to the Borg

- **Type:** Event
- **ID:** `STH_borg.7002`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7002](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7002)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** \[borg_invaded_fleet.GetName\] has been lost to the Borg (text key `STH_borg.7002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip1` ([image](https://www.stnewhorizons.org/pictures/assimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Despite the best efforts of our crews, the Borg presence throughout the \[borg_invaded_fleet.GetName\] was too strong and our defences were overrun. We are flagging the fleet as lost and potentially hostile.

## Trigger Conditions

The event can only fire if:

- Fleet flag *"borg_invaded_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Assimilate Leader:**
  - Assimilator: From
- **The source:**
  - Trigger event [STH_borg.7009](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) after 1 days
- Transfer ownership to: The source
- **Every Owned Ship:**
  - **Randomly choose one of:**
    - **60:**
      - Set ship flag *"marked_for_disassembly"*
      - **Set Timed Ship Flag:**
        - Flag: Marked Disassembly Delay
        - `days = 25`
    - **40:**
      - Set ship flag *"marked_for_assimilation"*
      - **Set Timed Ship Flag:**
        - Flag: Marked Assimilation Delay
        - `days = 25`

## Options (1)

1. This is a tragedy.

## Option 1 of 1: This is a tragedy.

Button text key: `STH_borg.7002.a`

### Effects

- Remove fleet flag *"borg_invaded_fleet"*
- **The source:**
  - Trigger event [STH_borg.7003](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md) after 30 days (random delay up to 60 days)

### Triggers events

- [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`) - via option 1 "It is a dark day for the \[Owner.GetName\]."

## Triggers (2)

Events this event fires:

- [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md) - from option 1
- [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`)
- depth 1: [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`) <- **this event**
- depth 1: [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`)
- depth 1: [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`)
- depth 1: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)
- depth 2: [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md)
- depth 2: [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`)
- depth 2: [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- depth 2: [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`)
- depth 3: [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`)

## Flags set by this event

`marked_assimilation_delay`, `marked_disassembly_delay`, `marked_for_assimilation`, `marked_for_disassembly`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
