# Contact Report: Leviathan

- **Type:** Event
- **ID:** `story.8`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.8](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Contact Report: Leviathan (text key `story.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_unspeakable_horror` ([image](https://www.stnewhorizons.org/pictures/unspeakable_horror.webp))
- **Source file:** `story_events.txt`

## Description (7 variants)

The event text has 7 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 7

News of the encounter with a deep-space construct of gargantuan proportion is spreading throughout the \[Root.GetName\]. While the entity does not appear to be of biological nature, its mere existence has inescapable ramifications for the possibilities of technology and mega-engineering.

## Description variant 2 of 7

The discovery of a giant monstrosity living in the void has made the \[Root.GetName\] appear all the more insignificant in the grand scheme of things. The first creature our proud empire encounters might just be its last. The leviathan's image has spread across the empire, causing mass hysteria and pleas for action.

Our fleet's report stated that the beast appears powerful enough to crush even the most capable armada, and recommends caution.

**Condition** (this text is used if):

- **Not:** Country flag *"StoryFirst"* is set

## Description variant 3 of 7

The discovery of a massive entity with unknown properties in the void has forced the \[Root.GetName\] to redefine all known parameters for the maximum surface area of any single construct with hostile capabilities. Survival rate projections should the \[Root.GetName\] come into conflict with the newly discovered entity are not promising.

Scientific and military units recommend continued observation, and specification upgrades to our existing armada.

## Description variant 4 of 7

The \[Root.GetSpeciesAdj\] populace is praying. The giant being encountered in the dark has caused many a denizen of the empire to fear for their sanity, or doubt their faith in the divine. Are these giants the guardians of all life and that which created it, or its enemy?

**Condition** (this text is used if):

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

## Description variant 5 of 7

The \[Root.GetName\] has encountered something that is beyond sublime. Giant beings, their sheer existence a testament to the unfathomable wonders of the universe, that make most lifeforms appear like flickering lights next to burning stars.

Despite the true nature of the leviathan being unknown, the people on \[Root.Capital.GetName\] are hopefully in awe of what has been found, and optimistic about what it may bring.

**Condition** (this text is used if):

- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Description variant 6 of 7

We have now found beings far surpassing anything encountered in our empire's spacefaring history. Life capable of growing to an unprecedented scale, rivaling moons in size and mass.

Nothing could have prepared us for this. This day will forever mark a turning point in the story of the \[Root.GetName\]. Let us hope we survive long enough to tell it.

**Condition** (this text is used if):

- Has authority type **Hive Mind** OR Country flag *"Story7"* is set

## Description variant 7 of 7

News of a giant being seen in the dark void of space is spreading across the empire like a plague. There is concern and optimistic wonder, but mostly brings an existential dread to the populace. Historical documents will record this day as one of tremendous importance.

**Condition** (this text is used if):

- **Any one of:**
  - Country flag *"Story1"* is set
  - Country flag *"Story2"* is set
  - Country flag *"Story3"* is set
  - Country flag *"Story4"* is set
  - Country flag *"Story5"* is set
  - Country flag *"Story6"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"Story8"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"Story8"*
- **If the following is true:**
  - **Not:** Country flag *"StoryFirst"* is set
- **Then do:**
  - Set country flag *"StoryFirst"*
- **If the following is true:**
  - **Not:** Country flag *"first_alien_life"* is set
- **Then do:**
  - Set country flag *"first_alien_life"*
- **If the following is true:**
  - **Not:** Country flag *"first_contact_event"* is set
- **Then do:**
  - Set country flag *"first_contact_event"*

## Options (4)

1. Is this darkness all that exists?
2. We are but motes of dust.
3. It is awe-inspiring.
4. Information received. Updating databanks.

## Option 1 of 4: Is this darkness all that exists?

Button text key: `story.8.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"StoryFirst"* is set

## Option 2 of 4: We are but motes of dust.

Button text key: `story.8.b`

### Shows if

The option is only shown if:

- Country flag *"StoryFirst"* is set
- **None of these:**
  - Has **Fanatic Xenophile** ethic
  - Has **Xenophile** ethic
  - Has authority type **Machine Intelligence**

## Option 3 of 4: It is awe-inspiring.

Button text key: `story.8.c`

### Shows if

The option is only shown if:

- Country flag *"StoryFirst"* is set
- Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic

## Option 4 of 4: Information received. Updating databanks.

Button text key: `story.8.d`

### Shows if

The option is only shown if:

- Country flag *"StoryFirst"* is set
- Has authority type **Machine Intelligence**

## Flags set by this event

`first_alien_life`, `first_contact_event`, `Story8`, `StoryFirst`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
