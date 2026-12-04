# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.34`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.34](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.34)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The strike team leader is convinced by \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s argument that the \[Root.Owner.GetName\] is not involved in the subterfuge, and agrees to let the team return to the \[Root.Fleet.GetName\] only after verifying the destruction of the ship's communications array to prevent warning the \[From.GetName\] government.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"pjem_exposed"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.34.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"pjem_visit_in_progress"*
    - Establish Communications: Root.Fromfrom
  - **The source's source:**
    - Trigger event [STH_vulcan_story.35](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) after 3 days

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`) - via option 2 "This is none of our concern!"

## Triggers (1)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`) <- **this event**
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
