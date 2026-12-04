# STH_traditions.61

- **Type:** Event
- **ID:** `STH_traditions.61`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.61](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_tradition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- Has Active Tradition: Dominus OR Has adopted tradition **Dominus**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_terran_story.200](https://www.stnewhorizons.org/ai/events/STH_terran_story.200.md) after 100 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Triggers (1)

Events this event fires:

- [Scientists wants an audience](https://www.stnewhorizons.org/ai/events/STH_terran_story.200.md) (`STH_terran_story.200`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md) <- **this event**
- depth 1: [Scientists wants an audience](https://www.stnewhorizons.org/ai/events/STH_terran_story.200.md) (`STH_terran_story.200`)
- depth 2: [Red Matter](https://www.stnewhorizons.org/ai/events/STH_terran_story.201.md) (`STH_terran_story.201`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
