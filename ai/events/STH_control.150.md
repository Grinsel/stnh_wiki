# AI Breakthrough!

- **Type:** Event
- **ID:** `STH_control.150`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.150](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** AI Breakthrough! (text key `STH_control.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Our leading military scientists and admirals across a number of bases and science labs have made a major breakthrough in the program which has been dubbed as 'Control'.

One report suggests that this was one of the easier projects, almost as if the secrets wanted to be revealed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"control_stage_3"*

## Options (1)

1. This is fantastic.

## Option 1 of 1: This is fantastic.

Button text key: `STH_control.150.a`

### Effects

- **The owner:**
  - Small Fixed Influence Cost: **yes**
- **Add Stored Research:**
  - Type: Engineering
  - `amount = 200`
- **Add Stored Research:**
  - Type: Physics
  - `amount = 200`
- **The owner:**
  - Trigger event [STH_control.151](https://www.stnewhorizons.org/ai/events/STH_control.151.md) after 10 days (random delay up to 10 days)

### Triggers events

- [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`)

## Triggered By (1)

Events that fire this event:

- [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`) - via option 2 "Let our military correct the problem."

## Triggers (1)

Events this event fires:

- [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_control.15.md) (`STH_control.15`)
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.150.md) (`STH_control.150`) <- **this event**
- depth 1: [AI Breakthrough!](https://www.stnewhorizons.org/ai/events/STH_control.51.md) (`STH_control.51`)
- depth 2: [Report of Rogue AI Fleet](https://www.stnewhorizons.org/ai/events/STH_control.151.md) (`STH_control.151`)
- depth 2: [Reports of attacks](https://www.stnewhorizons.org/ai/events/STH_control.100.md) (`STH_control.100`)
- depth 3: [`STH_control.152`](https://www.stnewhorizons.org/ai/events/STH_control.152.md)

## Flags set by this event

`control_stage_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
