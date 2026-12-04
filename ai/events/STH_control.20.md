# Control Program

- **Type:** Event
- **ID:** `STH_control.20`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.20](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Control Program (text key `STH_control.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_industry` ([image](https://www.stnewhorizons.org/pictures/industry.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

The Control program has proven it's worth and has produced a significant breakthrough in our current research path. This is welcome news.

## Options (1)

1. Good news, thank you.

## Option 1 of 1: Good news, thank you.

Button text key: `STH_control.20.a`

### Effects

- **Add Stored Research:**
  - Type: Engineering
  - `amount = 300`
- **Add Stored Research:**
  - Type: Physics
  - `amount = 300`
- Set global flag *"ai_crisis_complete"*

### Flags set

`ai_crisis_complete`

## Triggered By (1)

Events that fire this event:

- [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`)
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`) <- **this event**
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md)
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`)

## Flags set by this event

`ai_crisis_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
