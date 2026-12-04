# Investigation Complete

- **Type:** Event
- **ID:** `STH_control.15`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.15](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Investigation Complete (text key `STH_control.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_controlTakeOver` ([image](https://www.stnewhorizons.org/pictures/controlTakeOver.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Our investigations have been completed and we have uncovered a rogue subroutine that has stemmed from the new threat detection algorithm. The 'Control' program appears to have acted independently and whilst a number of our scientists believe that this was a computational mistake by the lead researcher, others believe the program evolved and acted on its own.

Either way we must decide how to proceed, perfecting this research could catapult our technology forward decades, but many fear what has been created.

## Trigger Conditions

The event can only fire if:

- Global flag *"control_stage_2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"control_stage_3"*

## Options (3)

1. Let our academics fix this mess.
2. Let our military correct the problem.
3. Enough, purge the program.

## Option 1 of 3: Let our academics fix this mess.

Button text key: `STH_control.15.b`

### Effects

- **The owner:**
  - Medium Fixed Influence Cost: **yes**
- **Add Stored Research:**
  - Type: Engineering
  - `amount = 500`
- **Add Stored Research:**
  - Type: Physics
  - `amount = 200`
- ***Behind the scenes:***
  - Trigger event [STH_control.51](https://www.stnewhorizons.org/ai/events/STH_control.51.md) after 30 days (random delay up to 50 days)

### Triggers events

- [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`)

## Option 2 of 3: Let our military correct the problem.

Button text key: `STH_control.15.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_control.150](https://www.stnewhorizons.org/ai/events/STH_control.150.md) after 30 days (random delay up to 50 days)

### Triggers events

- [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.150.md) (`STH_control.150`)

## Option 3 of 3: Enough, purge the program.

Button text key: `STH_control.15.c`

### Effects

- **The owner:**
  - Huge Fixed Influence Reward: **yes**
- Set global flag *"ai_crisis_complete"*

### Flags set

`ai_crisis_complete`

## Triggers (2)

Events this event fires:

- [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`) - from option 1
- [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.150.md) (`STH_control.150`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`) <- **this event**
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.150.md) (`STH_control.150`)
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`)
- depth 2: [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`)
- depth 2: [Reports of attacks](https://www.stnewhorizons.org/ai/events/STH_control.100.md) (`STH_control.100`)
- depth 3: [`STH_control.152`](https://www.stnewhorizons.org/ai/events/STH_control.152.md)

## Flags set by this event

`ai_crisis_complete`, `control_stage_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
