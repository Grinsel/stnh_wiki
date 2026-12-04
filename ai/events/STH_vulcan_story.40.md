# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.40`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.40](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The strike team sent to \[FromFromFromFrom.GetName\] have failed in their mission and appear to have been captured by the \[FromFrom.GetName\] in conjunction with their \[From.GetName\] lap-sehlats.

While the admiralty remains convinced that \[FromFromFromFrom.GetName\] harbours a covert listening post, we have no evidence to convince the wider quadrant of the \[FromFrom.GetSpeciesName\]'s subterfuge.

## Description variant 2 of 4

Our patronage of the \[From.GetName\] has proven beneficial to both parties, with the crew of a \[From.GetSpeciesName\] ship on a cultural mission to our holy world of \[FromFromFromFrom.GetName\] aiding in the rescue of \[Root.GetSpeciesName\] monks held hostage by a strike team from the \[FromFromFrom.GetName\].

Looking for evidence of our covert listening post, the \[FromFromFrom.GetSpeciesName\]s were subdued by the \[From.GetSpeciesName\]s.

While the \[From.GetName\] ship uncovered the listening post, the \[From.GetCaptainTitle\] decided to honour the spirit of our partnership and render the \[FromFromFrom.GetSpeciesName\] strike team into \[Root.GetSpeciesName\] custody.

## Description variant 3 of 4

By turning the \[FromFromFrom.GetSpeciesName\] strike team over to the authorities on \[FromFrom.Capital.GetName\], we have solidified our partnership with the \[FromFrom.GetName\].

While this may mean future relations with the \[FromFromFrom.GetName\] are strained, it is in \[Root.Capital.GetName\]'s interests to ensure relations with the \[FromFrom.GetSpeciesName\]s remain strong.

## Description variant 4 of 4

The \[FromFromFrom.GetName\] has shamed itself in the eyes of the galactic community, after dispatching a military mission to the defenceless \[FromFrom.GetSpeciesName\] holy world of \[FromFromFromFrom.GetName\].

The \[FromFromFrom.GetSpeciesName\] strike team on \[FromFromFromFrom.GetName\] appear to have been thwarted by the crew of a passing \[From.GetName\] ship on a cultural mission to the planet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"pjem_strike_stopped"*
- Remove country flag *"pjem_crisis"*

## Options (3)

1. Intolerable!
2. Intriguing.
3. Understood.

## Option 1 of 3: Intolerable!

Button text key: `STH_vulcan_story.40.a`

### Effects

- **Exclusive Trigger:**
  - Country flag *"andorian_empire"* is set
- Apply opinion modifier *"opinion_concerned"* towards Root -> From
- Apply opinion modifier *"opinion_very_concerned"* towards Root -> FromFrom

## Option 2 of 3: Intriguing.

Button text key: `STH_vulcan_story.40.b`

### Effects

- **Exclusive Trigger:**
  - Country flag *"vulcan_high_command"* is set
- Apply opinion modifier *"opinion_medium_boost"* towards Root -> From

## Option 3 of 3: Understood.

Button text key: `STH_vulcan_story.40.c`

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`) - via option 2 "Keep the listening post secret."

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
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`) <- **this event**

## Flags set by this event

`pjem_strike_stopped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
