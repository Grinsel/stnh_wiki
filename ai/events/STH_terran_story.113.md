# The NX No More

- **Type:** Event
- **ID:** `STH_terran_story.113`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.113](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The NX No More (text key `STH_terran_story.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_02_destroyed` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

ISS Enterprise has been destroyed by enemy forces. With the flagship proving inadequate to combat the rebel threat, there is little appetite on \[Root.Capital.GetName\] in continuing the NX Project further.

## Trigger Conditions

The event can only fire if:

- **FromFromFrom:**
  - Ship flag *"terran_nx_01"* is set
- **From:**
  - Country flag *"builtNXterran"* is set
  - Country flag *"terran_empire"* is set
  - **Not:** Country flag *"builtNX2terran"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **From:**
    - Set country flag *"terran_nx_destroyed"*

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_terran_story.113.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

## Flags set by this event

`terran_nx_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
