# Contact Report: Planetary Animalia

- **Type:** Event
- **ID:** `story.3`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.3](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Planetary Animalia (text key `story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The \[Root.GetName\] is abuzz with news of the alien life that was found.

While hardly intelligent by \[Root.GetSpeciesAdj\] standards, the fascinating beings defy easy classification and hint at the immense complexities and possibilities of the universe.

**Condition** (this text is used if):

- **Not:** Country flag *"StoryFirst"* is set

## Description variant 2 of 4

We have confirmed animal life on an alien world.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 3 of 4

The priesthoods on \[Root.Capital.GetName\] had a generally favorable reaction to the reports of complex - yet dumb - organisms found on alien planets.

The findings did spark some inter-doctrinal debate - is this proof that the \[Root.GetSpeciesNamePlural\] are the lords of all within creation, or have we simply not yet encountered our brethren from beyond the void?

**Condition** (this text is used if):

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Description variant 4 of 4

Following previous reports on alien life, \[Root.GetSpeciesAdj\] xeno-biologists are pleased to learn to complex life forms that appear not too different from what we would find on \[Root.Capital.GetName\].

The beings still defy easy classification and hardly possess anything more than purely animal instincts, but their existence does indicate that some patterns of life are indeed universal.

**Condition** (this text is used if):

- Country flag *"Story1"* is set OR Country flag *"Story2"* is set

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- **None of these:**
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
- Set country flag *"root"*

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

## Triggered By (6)

Events that fire this event:

- [Weapons Target Range](https://www.stnewhorizons.org/ai/events/anomaly.50.md) (`anomaly.50`) - via its own effects (not a specific option)
- [What Music They Make](https://www.stnewhorizons.org/ai/events/anomaly.145.md) (`anomaly.145`) - via option 1 "Fascinating."
- [Wooden Hegemony](https://www.stnewhorizons.org/ai/events/anomaly.3055.md) (`anomaly.3055`) - via its own effects (not a specific option)
- [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`) - via option 1 "Excellent."
- [The Rulers of the Water Plains](https://www.stnewhorizons.org/ai/events/anomaly.4100.md) (`anomaly.4100`) - via its own effects (not a specific option)
- [Lurking in the Dark](https://www.stnewhorizons.org/ai/events/anomaly.4115.md) (`anomaly.4115`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`) <- **this event**

## Flags set by this event

`first_alien_life`, `root`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
