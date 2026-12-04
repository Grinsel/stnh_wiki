# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.39`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.39](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The strike team sent to \[FromFromFromFrom.GetName\] have signalled an update on their progress. Interrupted in their mission by a \[From.GetName\] cultural mission, the \[From.GetSpeciesName\]s were able to overpower and subdue our forces on \[FromFromFromFrom.GetName\].

Fortunately, the \[From.GetSpeciesName\] \[From.GetCaptainTitle\] unearthed evidence of the \[FromFrom.GetSpeciesName\] surveillance apparatus hidden underneath the monastery and has allowed our assets on \[FromFromFromFrom.GetName\] to share the news with the entire quadrant.

It is clear that the \[From.GetSpeciesName\] people are more than just \[FromFrom.GetSpeciesName\] lap-sehlats, and many on \[Root.Capital.GetName\] believe we should attempt to improve relations with their government.

## Description variant 2 of 4

Our covert subspace listening post on \[FromFromFromFrom.GetName\] has been revealed to the entire quadrant.

An elite \[FromFromFrom.GetSpeciesName\] strike team had taken control of the monastery briefly before a \[From.GetName\] cultural mission arrived at the planet. While attempting a rescue of our people, the \[From.GetSpeciesName\]s uncovered evidence of the listening post.

In an irrational display typical of their species, the \[From.GetSpeciesName\]s then proceeded to allow the \[FromFromFrom.GetSpeciesName\] team to withdraw and broadcast their findings.

The listening post has been damaged beyond repair in the fighting, and worse our relations with the wider quadrant have suffered.

## Description variant 3 of 4

News that the \[FromFrom.GetName\] was using its holy sites to hide covert listening posts spread rapidly after the \[FromFromFrom.GetSpeciesName\] strike team on \[FromFromFromFrom.GetName\] were allowed to depart.

While the implications for \[Root.Capital.GetName\] - \[FromFrom.Capital.GetName\] relations are worrying, it appears that the \[FromFromFrom.GetName\] will be open to further dialogue in the future.

## Description variant 4 of 4

News that the \[FromFrom.GetName\] was using its holy sites to hide covert listening posts has spread rapidly after a strike team of \[FromFromFrom.GetSpeciesName\] elite forces struck \[FromFromFromFrom.GetName\].

While the \[FromFromFrom.GetSpeciesName\]s were subdued by the crew of a \[From.GetName\] ship on a cultural mission, when the \[From.GetSpeciesName\]s uncovered evidence supporting the \[FromFromFrom.GetName\]'s claims they allowed the strike team to return to \[FromFromFrom.Capital.GetName\] with their proof.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"pjem_exposed"*
- Remove country flag *"pjem_crisis"*

## Options (3)

1. Excellent!
2. Most unfortunate.
3. Understood.

## Option 1 of 3: Excellent!

Button text key: `STH_vulcan_story.39.a`

### Effects

- **Exclusive Trigger:**
  - Country flag *"andorian_empire"* is set
- **Every Relation:**
  - **Where:**
    - **Not:** Country flag *"vulcan_high_command"* is set
  - Apply opinion modifier *"opinion_pjem_exposed_victim"* towards The previous scope
- Apply opinion modifier *"opinion_pjem_exposed_human_andorian"* towards Root -> From

## Option 2 of 3: Most unfortunate.

Button text key: `STH_vulcan_story.39.b`

### Effects

- **Exclusive Trigger:**
  - Country flag *"vulcan_high_command"* is set
- **FromFromFromFrom:**
  - Remove modifier **"Covert Subspace Listening Post"**
- **Every Relation:**
  - Apply opinion modifier *"opinion_pjem_exposed"* towards The previous scope
- Apply opinion modifier *"opinion_pjem_exposed_human_vulcan"* towards Root -> From

## Option 3 of 3: Understood.

Button text key: `STH_vulcan_story.39.c`

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`) - via option 1 "Expose the listening post."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`) <- **this event**
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

## Flags set by this event

`pjem_exposed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
