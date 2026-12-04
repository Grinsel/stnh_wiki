# Research Sabotaged!

- **Type:** Event
- **ID:** `operation.1030`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1030](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Research Sabotaged! (text key `operation.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_archaeologists_escaping` ([image](https://www.stnewhorizons.org/pictures/archaeologists_escaping.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our research networks have been compromised! An unknown infiltrator has upended many of our data libraries, stealing research for their own use and causing significant delays to our ongoing studies.

Our teams were able to switch to backup systems quite rapidly, but this will slow their progress. It's estimated that months may pass before we're able to re-integrate our research & development processes with the existing corpus.

**Condition** (this text is used if):

- Is not a Gestalt Consciousness

## Description variant 2 of 2

Our research networks have been compromised! An unknown entity has infiltrated our data media, stealing research for their own use and causing significant disruption to our ongoing studies.

We were able to engage backup systems quite rapidly, but our progress from here will be slowed down. Months may pass before we're able to smoothly re-integrate research & development with our existing research libraries.

**Condition** (this text is used if):

- Is a Gestalt Consciousness

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Research Sabotaged"** for 360 days

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.target.GetAdj\] Research Secured](https://www.stnewhorizons.org/ai/events/operation.1026.md) (`operation.1026`) - via option 3 "Sabotage whatever we leave behind."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md)
- depth 1: [\[fromfrom.target.GetAdj\] Research Secured](https://www.stnewhorizons.org/ai/events/operation.1026.md) (`operation.1026`)
- depth 2: [Research Sabotaged!](https://www.stnewhorizons.org/ai/events/operation.1030.md) (`operation.1030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
