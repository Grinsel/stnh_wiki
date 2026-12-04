# Contact Report: Simple Forms of Life

- **Type:** Event
- **ID:** `story.1`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.1](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Simple Forms of Life (text key `story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Depending on:**
  - Trigger: Has Ethic
  - **Fanatic Spiritualist:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. \[Root.GetSpeciesAdj\] theologians have been partaking in arcane rites since this first sign that divine providence extends outside of \[Root.Capital.GetName\], attempting to find new answers.
  - **Fanatic Xenophobe:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. While far from intelligent, there is life out there. An inescapable reality, and a deeply unsettling prospect.
  - **Fanatic Xenophile:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. These little evolutionary marvels kindle in the \[Root.GetSpeciesAdj\] people a renewed hope of first contact with intelligent beings.
  - **Spiritualist:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. \[Root.GetSpeciesAdj\] theologians have been partaking in arcane rites since this first sign that divine providence extends outside of \[Root.Capital.GetName\], attempting to find new answers.
  - **Xenophobe:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. While far from intelligent, there is life out there. An inescapable reality, and a deeply unsettling prospect.
  - **Xenophile:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. These little evolutionary marvels kindle in the \[Root.GetSpeciesAdj\] people a renewed hope of first contact with intelligent beings.
  - **Gestalt Consciousness:**
    - **If the following is true:**
      - Has civic **Determined Exterminator**
    - **Then do:**
      - Alien microbes of an organic nature have been detected. Models for the probability of organic alien sapients have been adjusted accordingly. If they exist, they will be found. They will be exterminated.
    - **Otherwise:**
      - We have confirmed the existence of lower forms of organic life outside of \[Root.Capital.GetName\]'s biosphere.
  - **Fail text:**
    - The \[Root.GetName\] is abuzz with news of the alien organisms discovered some time ago. While far from intelligent, there is life out there.

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- Is a normal country
- **None of these:**
  - Country flag *"Story1"* is set
  - Country flag *"Story2"* is set
  - Country flag *"Story3"* is set
  - Country flag *"Story4"* is set
  - Country flag *"Story5"* is set
  - Country flag *"Story6"* is set
  - Country flag *"Story7"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"first_alien_life"* is set
- **Then do:**
  - Set country flag *"first_alien_life"*
- Set country flag *"StoryFirst"*
- Set country flag *"Story1"*

## Options (2)

1. Intriguing.
2. Disconcerting.

## Option 1 of 2: Intriguing.

Button text key: `INTRIGUING`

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

## Triggered By (6)

Events that fire this event:

- [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`) - via option 1 "A triffidian menace."
- [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`) - via its own effects (not a specific option)
- [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`) - via option 1 "Delightful."
- [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`) - via its own effects (not a specific option)
- [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`) - via its own effects (not a specific option)
- [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`)
- depth 1: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`) <- **this event**
- depth 2: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`)
- depth 2: [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`)
- depth 2: [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`)
- depth 2: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`)
- depth 2: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`)

## Flags set by this event

`first_alien_life`, `Story1`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
