# Locutus Captured

- **Type:** Event
- **ID:** `STH_borg_story.128`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.128](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.128)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Locutus Captured (text key `STH_borg_story.128.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation2` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Cube 100359 has shut down for regeneration in response to subcommand directive from the Locutus node pathway. Error. Unable to verify authenticity of subcommand directive. Locutus is not on board. Begin full purge of node authorization and restore power to combat systems. Estimated time to adapt: 180 cycles.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

## Triggered By (1)

Events that fire this event:

- [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`)
- depth 1: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`)
- depth 1: [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`)
- depth 1: [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`)
- depth 2: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) (`STH_borg_story.127`)
- depth 2: [Locutus Captured](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) (`STH_borg_story.128`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
