# Contact Report: Deep Space Dwellers

- **Type:** Event
- **ID:** `story.2`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.2](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Deep Space Dwellers (text key `story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The \[Root.GetName\] is abuzz with news of the alien organisms encountered some time ago.

Seemingly native to deep space, they make the extremophile creatures of \[Root.Capital.GetName\] appear frail by comparison.

**Condition** (this text is used if):

- **Any one of:**
  - **All of:**
    - Country flag *"StoryFirst"* is set
    - **None of these:**
      - Has **Fanatic Xenophile** ethic
      - Has **Xenophile** ethic
      - Has **Gestalt Consciousness** ethic
  - **None of these:**
    - Country flag *"StoryFirst"* is set
    - Has **Gestalt Consciousness** ethic

## Description variant 2 of 4

We have observed extremophile organics navigating deep space.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 3 of 4

The \[Root.GetName\] is abuzz with news of the alien organisms encountered some time ago.

Seemingly native to deep space, they make the extremophile creatures of \[Root.Capital.GetName\] appear frail by comparison. While some doubted, encountering alien life was ultimately expected and anticipated - but nothing could have prepared expectant \[Root.GetSpeciesAdj\] xeno-biologists for the fascinatingly extreme conditions in which this life thrives.

**Condition** (this text is used if):

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Description variant 4 of 4

The subjects of the \[Root.GetName\] receive the report of the encounter with new and unusual alien beings with relative calm.

The supposed vacuum habitat of the aliens sparked some short-lived controversy in certain circles of the scientific community on \[Root.Capital.GetName\], but the previous discovery of lower forms of life had largely prepared all \[Root.GetSpeciesNamePlural\] for the shock.

**Condition** (this text is used if):

- Country flag *"Story1"* is set
- **Not:** Has **Gestalt Consciousness** ethic

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- **None of these:**
  - Country flag *"Story2"* is set
  - Country flag *"Story3"* is set
  - Country flag *"Story4"* is set
  - Country flag *"Story5"* is set
  - Country flag *"Story6"* is set
  - Country flag *"Story7"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"StoryFirst"* is set
- **Then do:**
  - Set country flag *"StoryFirst"*
- **If the following is true:**
  - **Not:** Country flag *"first_alien_life"* is set
- **Then do:**
  - Set country flag *"first_alien_life"*
- Set country flag *"Story2"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

## Triggered By (4)

Events that fire this event:

- [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`) - via its own effects (not a specific option)
- [Atmospheric Ecosystem](https://www.stnewhorizons.org/ai/events/anomaly.300.md) (`anomaly.300`) - via its own effects (not a specific option)
- [Silicon Life Forms](https://www.stnewhorizons.org/ai/events/anomaly.695.md) (`anomaly.695`) - via its own effects (not a specific option)
- [Gigantic Skeleton](https://www.stnewhorizons.org/ai/events/anomaly.2520.md) (`anomaly.2520`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`)
- depth 1: [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`) <- **this event**
- depth 2: [Gigantic Skeleton](https://www.stnewhorizons.org/ai/events/anomaly.2520.md) (`anomaly.2520`)
- depth 2: [Atmospheric Ecosystem](https://www.stnewhorizons.org/ai/events/anomaly.300.md) (`anomaly.300`)
- depth 2: [Silicon Life Forms](https://www.stnewhorizons.org/ai/events/anomaly.695.md) (`anomaly.695`)

## Flags set by this event

`first_alien_life`, `Story2`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
