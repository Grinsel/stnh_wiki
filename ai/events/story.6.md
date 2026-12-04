# Contact Report: \[GetPreFTLUpperPlural\]

- **Type:** Event
- **ID:** `story.6`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.6](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: \[GetPreFTLUpperPlural\] (text key `story.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description (7 variants)

The event text has 7 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 7

The \[Root.GetName\] is abuzz with news of the \[GetPreFTLLower\] alien civilization found by our fleets.

They may not be capable of space-flight, but the aliens of the \[primitive_planet.GetName\] are quantifiably intelligent and their society shows all the hallmarks of a moderately advanced culture.

**Condition** (this text is used if):

- **Not:** Country flag *"StoryFirst"* is set

## Description variant 2 of 7

We have confirmed the existence of a \[GetPreFTLLower\] alien culture. They have yet to develop FTL capability, handicapped as they are by their fragmented individuality.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 3 of 7

News of the \[GetPreFTLLower\] creatures exhibiting rudimentary intelligence - the so-called civilization of \[primitive_planet.GetName\] - is not received well on \[Root.Capital.GetName\].

A profound sense of unease permeates the public debate, as a vocal minority advocates establishing \[Root.GetSpeciesAdj\] hegemony over the alien planet by any means necessary, while most \[Root.GetSpeciesNamePlural\] would seemingly prefer to avoid the alien creatures or forget about them entirely.

**Condition** (this text is used if):

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Description variant 4 of 7

The report on the \[GetPreFTLLower\] civilization observed by our fleets is received with something as close to exultant jubilation as the academic elite of the \[Root.GetName\] will allow themselves to express.

Here, finally, is proof that the first tentative \[Root.GetSpeciesAdj\] steps into the darkness of space were not for naught. They may not be our equals, not yet, and it may be that we will not interact directly with them in our lifetimes, but their mere existence is a beacon of hope in a galaxy that otherwise appears deadened and unmoving.

**Condition** (this text is used if):

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Description variant 5 of 7

The scientific community on \[Root.Capital.GetName\] is excited to receive the report on intelligent alien life.

They may not be capable of space-flight, but the aliens of \[primitive_planet.GetName\] are quantifiably intelligent and their society shows all the hallmarks of a moderately advanced culture. Prominent xenologists note that this is an excellent opportunity to study a society perhaps not unlike the ones we have previously only found ancient remains of.

**Condition** (this text is used if):

- Country flag *"Story5"* is set

## Description variant 6 of 7

The report on a \[GetPreFTLLower\] culture is welcomed by \[Root.GetSpeciesAdj\] researchers, following previous discoveries relating to pre-sapient species.

As far as we are aware the \[Root.GetName\] is the first civilization to take to the stars, but it is fascinating to learn that some other cultures may only be a few millennia, or possibly even centuries, behind.

**Condition** (this text is used if):

- Country flag *"Story4"* is set

## Description variant 7 of 7

Effectively capping off previous discoveries of lower forms of life, the report on the \[GetPreFTLLower\] aliens of \[primitive_planet.GetName\], encountered by our fleets has reignited interest in the xenological sciences on \[Root.Capital.GetName\], previously considered a largely theoretical field.

**Condition** (this text is used if):

- Country flag *"Story1"* is set OR Country flag *"Story2"* is set OR Country flag *"Story3"* is set

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- **None of these:**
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
- Set country flag *"Story6"*

## Options (2)

1. Interesting.
2. Disconcerting.

## Option 1 of 2: Interesting.

Button text key: `INTERESTING`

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

## Triggered By (3)

Events that fire this event:

- [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`) - via option 1 "Interesting."
- [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`) - via option 1 "Interesting."
- [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5001.md) (`anomaly.5001`)
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/anomaly.5003.md) (`anomaly.5003`)
- depth 1: [Contact Report: \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/story.6.md) (`story.6`) <- **this event**
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.5.md) (`action.5`)
- depth 2: [\[primitive_civ.GetName\] Encountered](https://www.stnewhorizons.org/ai/events/action.6.md) (`action.6`)
- depth 3: [`action.12`](https://www.stnewhorizons.org/ai/events/action.12.md)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.101.md) (`galactic_features.101`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.102.md) (`galactic_features.102`)
- depth 4: [Alien Proto-Civilization Encountered](https://www.stnewhorizons.org/ai/events/galactic_features.103.md) (`galactic_features.103`)

## Flags set by this event

`first_alien_life`, `Story6`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
