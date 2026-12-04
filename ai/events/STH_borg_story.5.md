# Imperfect Thinking

- **Type:** Event
- **ID:** `STH_borg_story.5`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.5](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Imperfect Thinking (text key `STH_borg_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

We have successfully purged the damaged nodes within the network and further corruption within the Collective has been repaired. All errant identity fragments have been neutralised leaving the collectives integrity intact. The collective remains whole and undisrupted.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_civil_war"* (10000 days)

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

## Triggered By (2)

Events that fire this event:

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1.md) (`STH_borg_story.1`) - via option 1 "Expend maximum resources.", option 2 "Expend sufficient resources."
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`) - via option 1 "Expend maximum resources.", option 2 "Expend sufficient resources."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`) <- **this event**
- depth 2: [`STH_borg_story.6`](https://www.stnewhorizons.org/ai/events/STH_borg_story.6.md)
- depth 2: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1.md) (`STH_borg_story.1`)

## Flags set by this event

`recent_civil_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
