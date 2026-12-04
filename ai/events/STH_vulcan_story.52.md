# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.52`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.52](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The upcoming cultural mission to the \[From.GetSpeciesName\] holy world of \[FromFromFrom.GetName\] has been cancelled following shocking news from the \[FromFrom.GetName\].

An elite \[FromFrom.GetSpeciesName\] strike team infiltrated the monastery on \[FromFromFrom.GetName\] and uncovered incontrovertible proof that the \[FromFrom.GetSpeciesName\]s had located a covert subspace listening post beneath it.

The \[FromFrom.GetName\]'s reputation across the quadrant has suffered, while sympathy for the \[FromFromFrom.GetName\] has grown.

## Description variant 2 of 4

The ongoing cultural mission to the \[From.GetSpeciesName\] holy world of \[FromFromFrom.GetName\] has been cut short following shocking news from the \[FromFrom.GetName\].

An elite \[FromFrom.GetSpeciesName\] strike team infiltrated the monastery on \[FromFromFrom.GetName\] and uncovered incontrovertible proof that the \[FromFrom.GetSpeciesName\]s had located a covert subspace listening post beneath it.

The \[FromFrom.GetName\]'s reputation across the quadrant has suffered, while sympathy for the \[FromFromFrom.GetName\] has grown.

## Description variant 3 of 4

Our covert subspace listening post on \[FromFromFrom.GetName\] has been revealed to the entire quadrant.

An elite \[FromFrom.GetSpeciesName\] strike team had taken control of the monastery before uncovering evidence of the listening post beneath.

The listening post has been damaged beyond repair in the fighting, and worse our relations with the wider quadrant have suffered.

## Description variant 4 of 4

News that the \[From.GetName\] was using its holy sites to hide covert listening posts has spread rapidly after a strike team of \[FromFrom.GetSpeciesName\] elite forces struck \[FromFromFrom.GetName\] and a facility beneath the \[From.GetSpeciesName\] monastery.

The \[From.GetName\]'s reputation across the quadrant has suffered, while sympathy for the \[FromFrom.GetName\] has grown.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"pjem_crisis"*
- **If the following is true:**
  - **None of these:**
    - Country flag *"andorian_empire"* is set
    - Is a Vulcan story empire
- **Then do:**
  - Apply opinion modifier *"opinion_pjem_exposed_victim"* towards ROOT -> FROMFROM
- **If the following is true:**
  - Is not a Vulcan story empire
- **Then do:**
  - Apply opinion modifier *"opinion_pjem_exposed"* towards ROOT -> FROM

## Options (2)

1. Most unfortunate.
2. Understood.

## Option 1 of 2: Most unfortunate.

Button text key: `STH_vulcan_story.52.a`

### Effects

- **Exclusive Trigger:**
  - Country flag *"vulcan_high_command"* is set

## Option 2 of 2: Understood.

Button text key: `STH_vulcan_story.52.b`

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`) - via option 1 "Excellent!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`)
- depth 1: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`)
- depth 2: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`)
- depth 3: [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)
- depth 4: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`)
- depth 5: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
