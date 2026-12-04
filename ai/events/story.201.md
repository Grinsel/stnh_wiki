# Crystalline Entities

- **Type:** Event
- **ID:** `story.201`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.201](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Crystalline Entities (text key `story.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

Our \[This.Owner.GetResearchers\] have finished investigating the reports of extraordinary, free-floating crystal-like objects observed in the \[This.System.GetName\] system. Their findings are startling.

The ship-size objects and their slightly smaller but equally crystal-like satellites at first appeared inert, but sudden shifts in their orientation relative to our ships and new energy signatures emerging from within the prisms indicate that they might be alive - a fascinating prospect to be sure, but they should be approached with caution.

Our best and brightest are standing by to study these entities.

**Condition** (this text is used if):

- Is Xenophile

## Description variant 2 of 6

Our \[This.Owner.GetResearchers\] have finished investigating the reports of extraordinary, free-floating crystal-like objects observed in the \[This.System.GetName\] system. Their findings are startling.

The ship-size objects and their slightly smaller but equally crystal-like satellites at first appeared inert, but sudden shifts in their orientation relative to our ships and new energy signatures emerging from within the prisms indicate that they should be regarded as hazardous and approached with extreme caution.

We should deploy a fleet to gauge the crystals' offensive strength, should they possess any, and destroy them if they are a threat.

**Condition** (this text is used if):

- Is Xenophobe

## Description variant 3 of 6

Our \[This.Owner.GetResearchers\] have finished investigating the reports of extraordinary, free-floating crystal-like objects observed in the \[This.System.GetName\] system. Their findings are startling.

The ship-size objects and their slightly smaller but equally crystal-like satellites at first appeared inert, but sudden shifts in their orientation relative to our ships and new energy signatures emerging from within the prisms indicate that they should be regarded as hazardous and approached with caution.

As we do not wish to risk coming into conflict with these prismatic enigmas, we ought to establish remote surveillance and observe them from the capital.

**Condition** (this text is used if):

- Is Pacifist

## Description variant 4 of 6

Our \[This.Owner.GetResearchers\] have finished investigating the reports of extraordinary, free-floating crystal-like objects observed in the \[This.System.GetName\] system. Their findings are startling.

The ship-size objects and their slightly smaller but equally crystal-like satellites at first appeared inert, but sudden shifts in their orientation relative to our ships and new energy signatures emerging from within the prisms indicate that they are reacting to the presence of \[Root.Owner.GetSpeciesAdj\] ships.

The nature and origin of these crystals elude us at present, but there is something in their shape, their pristine angles, that resonates with the \[Root.Owner.GetSpeciesAdj\] soul. The \[Root.Owner.GetName\] ought to take a step back, and observe from a respectful distance.

**Condition** (this text is used if):

- Is Spiritualist

## Description variant 5 of 6

Our \[This.Owner.GetResearchers\] have finished investigating the reports of extraordinary, free-floating crystal-like objects observed in the \[This.System.GetName\] system. Their findings are startling.

The ship-size objects and their slightly smaller but equally crystal-like satellites at first appeared inert, but sudden shifts in their orientation relative to our ships and new energy signatures emerging from within the prisms indicate that they should be regarded as hazardous and approached with caution.

Even should we not find a martial use for them, studying a shattered crystal would no doubt yield interesting results.

**Condition** (this text is used if):

- Is Militarist

## Description variant 6 of 6

Our \[This.Owner.GetResearchers\] have finished investigating the reports of extraordinary, free-floating crystal-like objects observed in the \[This.System.GetName\] system. Their findings are startling.

The ship-size objects and their slightly smaller but equally crystal-like satellites at first appeared inert, but sudden shifts in their orientation relative to our ships and new energy signatures emerging from within the prisms indicate that they should be regarded as hazardous and approached with caution.

We can either attempt to engage with the potentially dangerous objects directly, or establish remote surveillance and observe them from a safe distance.

**Condition** (this text is used if):

- **None of these:**
  - Has **Militarist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Spiritualist** ethic
  - Has **Pacifist** ethic
  - Has **Fanatic Pacifist** ethic
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophile** ethic
  - Has **Fanatic Xenophile** ethic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"crystal_hostile_approach"*

## Options (3)

1. Easy prey.
2. Fascinating creatures.
3. We can learn to co-exist.

## Option 1 of 3: Easy prey.

Button text key: `story.201.aa`

**Tooltip:** *+500 for every Crystalline Entity fleet destroyed* (key `story.201.aa.crystalhunt`)

### Shows if

The option is only shown if:

- Is Xenophobe OR Is Militarist OR Is homicidal

### Effects

- Apply modifier **"Crystal Hunter"** for -1 days

## Option 2 of 3: Fascinating creatures.

Button text key: `story.201.bb`

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Crystalline Study
    - Location: This
    - Owner: Root

## Option 3 of 3: We can learn to co-exist.

Button text key: `story.201.cc`

### Shows if

The option is only shown if:

- Is Xenophile OR Is Pacifist

### Effects

- **The capital planet:**
  - **Enable special project:**
    - Name: Crystalline Pacification
    - Location: This
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`story.200`](https://www.stnewhorizons.org/ai/events/story.200.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`story.200`](https://www.stnewhorizons.org/ai/events/story.200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`story.200`](https://www.stnewhorizons.org/ai/events/story.200.md)
- depth 1: [Crystalline Entities](https://www.stnewhorizons.org/ai/events/story.201.md) (`story.201`) <- **this event**

## Flags set by this event

`crystal_hostile_approach`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
