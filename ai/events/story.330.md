# Ancient Mineral Processing Hub

- **Type:** Event
- **ID:** `story.330`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.330](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.330)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Ancient Mineral Processing Hub (text key `story.330.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have encountered a significant Ancient Mining Drone presence in the \[From.GetName\] system. It appears to be a major mining and mineral processing hub, perhaps the last of its kind in the galaxy.

**Condition** (this text is used if):

- **The owner:**
  - Has **Gestalt Consciousness** ethic

## Description variant 2 of 2

The \[Root.GetName\] has encountered a significant Ancient Mining Drone presence in the \[From.GetName\] system. It appears to be a major mining and mineral processing hub, perhaps the last of its kind in the galaxy.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has **Gestalt Consciousness** ethic

## Trigger Conditions

The event can only fire if:

- Target "drone country" exists
- **The owner:**
  - Has communications with Target "drone country"
  - **Not:** Country flag *"seen_drone_home"* is set
- **The source:**
  - Star flag *"drone_home_system"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"seen_drone_home"*

## Options (1)

1. Sure it is.

## Option 1 of 1: Sure it is.

Button text key: `story.330.a`

## Flags set by this event

`seen_drone_home`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
