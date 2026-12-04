# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.30`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[FromFrom.GetSpeciesName\] holy world of \[FromFromFrom.GetName\] appears to many on \[Root.Capital.GetName\] to be a paradox. The \[FromFrom.GetSpeciesName\] people claim to be innately logical, eschewing superstitions. However at the heart of their culture are a number of rituals and beliefs that are distinctly religious in nature.

By dispatching a cultural mission to the holy world of \[FromFromFrom.GetName\], we may be able to understand our neighbours better.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Remember this as target *"pjem_planet"*

## Options (2)

1. Dispatch a cultural mission.
2. \[Root.Capital.GetName\] has other priorities.

## Option 1 of 2: Dispatch a cultural mission.

Button text key: `STH_vulcan_story.30.a`

### Effects

- **Enable special project:**
  - Name: Visit Vulcan Holy World
  - Owner: Root
  - Location: Fromfromfrom

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 2: \[Root.Capital.GetName\] has other priorities.

Button text key: `STH_vulcan_story.30.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`) - via option 1 "Understood."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`)
- depth 1: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`)
- depth 2: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`) <- **this event**
- depth 3: [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)
- depth 4: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`)
- depth 5: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
