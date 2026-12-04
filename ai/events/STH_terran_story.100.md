# The NX Project

- **Type:** Event
- **ID:** `STH_terran_story.100`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.100](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The NX Project (text key `STH_terran_story.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_project` ([image](https://www.stnewhorizons.org/pictures/terran_nx_project.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

The rebels strengthen their positions with each passing day, but so does the \[Root.GetName\].

Designs for new kinds of weapons and tactical systems are under constant development. Special research teams are digging deeper and deeper into databanks of the conquered alien species, searching for anything which could provide the \[Root.GetName\] with an advantage in the war.

One of those teams now believes that they have gathered enough information from the Vulcan database to assemble a number of prototype, cutting-edge systems, including an incredibly powerful Warp V engine.

They have addressed \[Root.Ruler.GetTitle\] \[Root.Ruler.GetName\] \[Root.Ruler.GetHerHim\]self with the proposition of the 'NX Project' - a series of advanced battlecruisers which would be able to deliver a quick and decisive killing blow to this rebellion.

These ships will not come cheap, but when finished they will become the most destructive weapon in the \[Root.GetSpeciesName\] arsenal.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"builtNXterran"* is set
  - **For any owned ship where:**
    - Ship flag *"terran_nx_01"* is set
- Country flag *"terran_empire"* is set

## Options (2)

1. Proceed with the NX Project.
2. This is a waste of resources.

## Option 1 of 2: Proceed with the NX Project.

Button text key: `STH_terran_story.100.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terran_story.101](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) after 70 days (random delay up to 7 days)

### Triggers events

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`)

## Option 2 of 2: This is a waste of resources.

Button text key: `STH_terran_story.100.b`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md)
- depth 1: [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`)
- depth 2: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`) <- **this event**
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
