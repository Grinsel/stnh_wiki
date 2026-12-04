# To Boldly Conquer

- **Type:** Event
- **ID:** `STH_terran_story.114`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.114](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** To Boldly Conquer (text key `STH_terran_story.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_combatready` ([image](https://www.stnewhorizons.org/pictures/terran_nx_02_combatready.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

ISS Columbia and ISS Avenger have cleared spacedock above \[Root.Capital.GetName\] to join the Enterprise as an honor guard for the Imperial flagship. Despite the Coalition's plans to sabotage the new vessels, the launch proceeded without any issues.

All three warships are now standing by to depart and lead the Imperial Starfleet to victory.

## Trigger Conditions

The event can only fire if:

- Country flag *"builtNXterran"* is set
- Country flag *"terran_empire"* is set
- **Not:** Country flag *"terran_nx_destroyed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Set country flag *"builtNX2terran"*
  - Trigger event [STH_terran_story.130](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)

## Options (1)

1. Long live the \[Root.GetName\]!

## Option 1 of 1: Long live the \[Root.GetName\]!

Button text key: `STH_terran_story.114.a`

## Triggered By (1)

Events that fire this event:

- [Triumph in Peril](https://www.stnewhorizons.org/ai/events/STH_terran_story.112.md) (`STH_terran_story.112`) - via option 1 "Accelerate the Project.", option 3 "The \[Root.GetName\] will not be intimidated!"

## Triggers (1)

Events this event fires:

- [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) (`STH_terran_story.114`) <- **this event**

## Flags set by this event

`builtNX2terran`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
