# Breakthrough in AI Tech

- **Type:** Event
- **ID:** `STH_control.1`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.1](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Breakthrough in AI Tech (text key `STH_control.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_control` ([image](https://www.stnewhorizons.org/pictures/control.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Our scientists are pleased to reveal that following the completion of latest research our new automated threat assessment algorithm has been developed. A test roll out has begun at one of our research facilities, and initial reports are that the scientists have reported a number of interesting breakthroughs, and a significant increase in our understanding of AI.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_control.1 - started"*

## Options (1)

1. Safety would be improved by AI predictions.

## Option 1 of 1: Safety would be improved by AI predictions.

Button text key: `STH_control.1.a`

### Effects

- **Add Stored Research:**
  - Type: Engineering
  - `amount = 40`
- **Add Stored Research:**
  - Type: Physics
  - `amount = 40`
- Trigger event [STH_control.2](https://www.stnewhorizons.org/ai/events/STH_control.2.md) after 30 days

### Triggers events

- [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)

## Triggered By (3)

Events that fire this event:

- [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md) - via its own effects (not a specific option)
- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`) - via its own effects (not a specific option)
- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`) <- **this event**
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`)
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md)
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
