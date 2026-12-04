# Contact Report: Enigmatic Spacefarers

- **Type:** Event
- **ID:** `story.7`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.7](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Enigmatic Spacefarers (text key `story.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `story_events.txt`

## Description (7 variants)

The event text has 7 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 7

It did not take long for the \[Root.GetName\] to come across intelligent alien life.

The fleet's report to the \[Root.GetSpeciesAdj\] capital somewhat understates just how alien these forces appear, and only in passing mentions the failure to open comms.

**Condition** (this text is used if):

- **Not:** Country flag *"StoryFirst"* is set

## Description variant 2 of 7

We have encountered advanced alien life. Contact seems inevitable.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 3 of 7

\[Root.Capital.GetName\] is in an uproar following the news of unidentified ships sighted in the void.

Their intentions unknown, it would be prudent to assume the worst.

**Condition** (this text is used if):

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Description variant 4 of 7

The \[Root.GetName\] has finally encountered fellow wanderers among the stars.

Whatever the intentions of these aliens, the atmosphere on \[Root.Capital.GetName\] can best be described as rapturous. At last, someone to bear witness!

**Condition** (this text is used if):

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Description variant 5 of 7

We have now encountered intelligent life capable of space-flight.

In sharp contrast to the \[GetPreFTLLowerPlural\] previously observed by the \[Root.GetName\], we have yet to get a good look at the beings piloting the crafts that move through the dark with purpose unknown.

**Condition** (this text is used if):

- Country flag *"Story6"* is set

## Description variant 6 of 7

News of alien ships humming through the ether has reached \[Root.Capital.GetName\], in many ways ending the first chapter of the \[Root.GetName\]'s bid for a stellar empire.

**Condition** (this text is used if):

- **Not:** Has authority type **Machine Intelligence**
- Country flag *"Story1"* is set OR Country flag *"Story2"* is set OR Country flag *"Story3"* is set OR Country flag *"Story4"* is set OR Country flag *"Story5"* is set

## Description variant 7 of 7

We have observed the passage of alien vessels capable of advanced spaceflight. While communications have not yet been established, we can confirm that we \[Root.GetSpeciesNamePlural\] are not the only empire in the galaxy capable of stellar exploration.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**
- Country flag *"Story1"* is set OR Country flag *"Story2"* is set OR Country flag *"Story3"* is set OR Country flag *"Story4"* is set OR Country flag *"Story5"* is set

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- **None of these:**
  - Country flag *"Story7"* is set
  - Country flag *"first_contact_event"* is set
- **FROM:**
  - **None of these:**
    - Country flag *"radical_cult"* is set
    - Country flag *"first_contact_event"* is set
    - Country type is **Unaffected Race**
    - Country flag *"stnh_sleeping_giant"* is set
    - Country type is **Primitive**
    - **Has Relation Flag:**
      - Flag: No Coms
      - Who: Root
    - Country flag *"day_0"* is set
- Global flag *"game_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"Story7"*
- Set country flag *"has_encountered_other_empire"*
- **If the following is true:**
  - **Not:** Country flag *"StoryFirst"* is set
- **Then do:**
  - Set country flag *"StoryFirst"*
- **If the following is true:**
  - **Not:** Country flag *"first_alien_life"* is set
- **Then do:**
  - Set country flag *"first_alien_life"*

## Options (2)

1. Intriguing.
2. Worrying.

## Option 1 of 2: Intriguing.

Button text key: `INTRIGUING`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

## Option 2 of 2: Worrying.

Button text key: `WORRYING`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Flags set by this event

`first_alien_life`, `has_encountered_other_empire`, `Story7`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
