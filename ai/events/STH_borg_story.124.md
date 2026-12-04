# Locutus Killed

- **Type:** Event
- **ID:** `STH_borg_story.124`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.124](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Locutus Killed (text key `STH_borg_story.124.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation2` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Although the team partially accomplished their mission, the Borg were alerted to their presence as they attempted to retrieve Locutus. Facing escalating opposition from Borg drones, the team was forced to terminate their target. We can only take solace in the fact that the Borg can no longer use our officer against us.

## Trigger Conditions

The event can only fire if:

- Country flag *"assimilation_cube_has_locutus"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "borgCollective":**
  - Trigger event [STH_borg_story.127](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) after 1 days
- **The source (3rd level):**
  - **The leader:**
    - **Kill leader:**
      - Show Notification: **no**
  - **Every Owned Ship:**
    - Apply modifier **"The Borg envoy has been killed"** for 90 days
  - **Set Timed Fleet Flag:**
    - Flag: Adaptation Lockout
    - `days = 90`
  - Set Event Locked: **no**
- **The source's source:**
  - Set Event Locked: **no**

## Options (1)

1. They did what they had to do.

## Option 1 of 1: They did what they had to do.

Button text key: `STH_borg_story.124.a`

### Effects

- Remove country flag *"locutus_rescue_in_progress"*
- Remove country flag *"assimilation_cube_has_locutus"*

## Triggered By (1)

Events that fire this event:

- [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`) - via option 1 "Send in the commandos.", option 2 "Send the science team."

## Triggers (1)

Events this event fires:

- [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) (`STH_borg_story.127`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`)
- depth 1: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`) <- **this event**
- depth 1: [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`)
- depth 1: [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`)
- depth 2: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) (`STH_borg_story.127`)
- depth 2: [Locutus Captured](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) (`STH_borg_story.128`)

## Flags set by this event

`adaptation_lockout`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
