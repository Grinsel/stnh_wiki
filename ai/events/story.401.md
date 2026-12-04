# Void Clouds

- **Type:** Event
- **ID:** `story.401`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.401](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.401)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Void Clouds (text key `story.401.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our investigation into the peculiar cluster of debris and space-dust with the designation \[This.ContactCountry.GetName\] has yielded surprising results: it is a particulate cloud bristling with a powerful charge of unknown origin. It has no business exhibiting simple reflexive actions, let alone movements with purpose.

And yet it does.

There is something undeniably ominous about the hazy subject of the relayed video feeds. Perhaps there are things in the universe we should not tangle with.

**Condition** (this text is used if):

- Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

"A cloud," reads the awed report, collated from multiple sources. "Like a cloud of luminous star-stuff, billowing in the dark." The report goes on to refer to the phenomenon, somewhat poetically, as a "void cloud."

It is evident to the priesthoods of the \[Root.Owner.GetName\] that these clouds are heralds animated by some higher will. Exactly who or what this will belongs is the subject of heated debate, and is likely to remain so for the foreseeable future. Until such time as the Void Cloud's true nature can be ascertained, it would perhaps be prudent to treat the immense power evident in its roiling motion with some caution.

**Condition** (this text is used if):

- Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic

## Description variant 3 of 3

An investigation into a peculiar cluster of debris and space-dust previously dubbed \[This.ContactCountry.GetName\] has yielded surprising results; it is a particulate cloud bristling with a powerful charge of unknown origin that has no business exhibiting simple reflexive actions, let alone movements with purpose.

And yet it does.

There is something undeniably ominous about the hazy subject of the relayed video feeds. Perhaps there are things in the universe we should not tangle with.

**Condition** (this text is used if):

- **None of the following:**
  - Has **Spiritualist** ethic
  - Has **Fanatic Spiritualist** ethic

## Options (2)

1. Conduit for the divine or not, it must be studied.
2. Let us watch, but not interfere with it.

## Option 1 of 2: Conduit for the divine or not, it must be studied.

Button text key: `story.401.a.spiri`

### Shows if

The option is only shown if:

- Is Spiritualist

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Cloud Study
    - Location: This
    - Owner: Root

## Option 2 of 2: Let us watch, but not interfere with it.

Button text key: `story.401.c`

### Shows if

The option is only shown if:

- **Not:** Is Spiritualist

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Cloud Study
    - Location: This
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`story.400`](https://www.stnewhorizons.org/ai/events/story.400.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`story.400`](https://www.stnewhorizons.org/ai/events/story.400.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`story.400`](https://www.stnewhorizons.org/ai/events/story.400.md)
- depth 1: [Void Clouds](https://www.stnewhorizons.org/ai/events/story.401.md) (`story.401`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
