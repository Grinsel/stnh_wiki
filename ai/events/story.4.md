# Contact Report: Pre-Sapient Beings

- **Type:** Event
- **ID:** `story.4`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.4](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Pre-Sapient Beings (text key `story.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

The \[Root.GetName\] is abuzz with news of the alien beings encountered some time ago.

Their near-intelligence is fascinating, and it is sobering to realize that while the \[Root.GetName\] may only just have made its entrance on the galactic stage, we have already come a long way.

**Condition** (this text is used if):

- **Not:** Country flag *"StoryFirst"* is set

## Description variant 2 of 6

We have confirmed the existence of alien lifeforms on the evolutionary brink of consciousness.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 3 of 6

\[Root.GetSpeciesAdj\] congregations are buzzing with activity following news of the alien beings encountered some time ago.

The creatures' intelligence is fascinating, and it is sobering to realize that while the \[Root.GetName\] may only just have made its entrance on the galactic stage, we have already come a long way. There is heated debate on \[Root.Capital.GetName\] whether it would be our place to shepherd these creatures, should they ever achieve sapience and reach for the stars.

**Condition** (this text is used if):

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Description variant 4 of 6

The alien animals that were observed are cause for some consternation on \[Root.Capital.GetName\]. There is something in the video feeds - of their plodding gait and blank stares - that deeply disturbs the \[Root.GetSpeciesAdj\] populace.

Perhaps it is not their alien nature that concerns, but the xeno-biologists' insistence that they are very much like us. A warped mirror image of a shambling evolutionary past that the \[Root.GetName\] would rather forget.

**Condition** (this text is used if):

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Description variant 5 of 6

The \[Root.GetSpeciesAdj\] newsnets are ablaze with discussion and debate over the alien beings encountered some time ago.

The creatures' intelligence is fascinating, and it is sobering to realize that while the \[Root.GetName\] may only just have made its entrance on the galactic stage, we have already come a long way. Most \[Root.GetSpeciesNamePlural\] agree that it is an obligation and our moral duty to help other races make the same journey, when they are ready.

**Condition** (this text is used if):

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Description variant 6 of 6

Following previous discoveries of lower forms of life, the \[Root.GetSpeciesAdj\] capital receives news of the observation of beings with impressive, if latent, cognitive capabilities and great evolutionary potential.

The report is received with marked enthusiasm.

**Condition** (this text is used if):

- Country flag *"Story1"* is set OR Country flag *"Story2"* is set OR Country flag *"Story3"* is set

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- **None of these:**
  - Country flag *"has_uplifted_species"* is set
  - Country flag *"Story4"* is set
  - Country flag *"Story41"* is set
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
- Set country flag *"Story4"*

## Options (2)

1. Fascinating.
2. Disconcerting.

## Option 1 of 2: Fascinating.

Button text key: `FASCINATING`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

## Option 2 of 2: Disconcerting.

Button text key: `DISCONCERTING`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Triggered By (4)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`) - via its own effects (not a specific option)
- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`) - via its own effects (not a specific option)
- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`) - via its own effects (not a specific option)
- [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`) <- **this event**
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

## Flags set by this event

`first_alien_life`, `Story4`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
