# Crystal Ball

- **Type:** Event
- **ID:** `story.220`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.220](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.220)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Crystal Ball (text key `story.220.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We see significant crystalline presence in the \[From.GetName\] system. Evidently some kind of den - or at least a hub of crystalline activity, such as it is - \[From.GetName\] is home to a crystal construct unlike any previously encountered.

This construct exhibits several properties associated with the crystalline entities, but greatly exaggerated.

**Condition** (this text is used if):

- **The owner:**
  - Has **Gestalt Consciousness** ethic

## Description variant 2 of 2

The \[Root.GetName\] reports a significant crystalline presence in the \[From.GetName\] system. There is little to indicate whether this is an ancestral home of the creatures, but never before have this many crystalline entities been observed in one system at once.

Initial readings point to the unusual crystal construct in the system being of some interest, should we be able to... disassemble it.

**Condition** (this text is used if):

- **The owner:**
  - Has active modifier **Crystal Hunter**
  - **Not:** Has **Gestalt Consciousness** ethic

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Star flag *"crystal_home_system"* is set
  - **For any ship in system where:**
    - Ship size is **Crystal Nidus**
- **The owner:**
  - Country type is **Fail text**
  - Country flag *"crystal_hostile_approach"* is set OR Country flag *"crystal_nonhostile_approach"* is set
  - **Not:** Country flag *"found_crystal_construct"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"found_crystal_construct"*

## Options (2)

1. OK
2. Battlestations!

## Option 1 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has active modifier **Crystal Hunter**

## Option 2 of 2: Battlestations!

Button text key: `BATTLESTATIONS`

### Shows if

The option is only shown if:

- **The owner:**
  - Has active modifier **Crystal Hunter**

## Flags set by this event

`found_crystal_construct`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
