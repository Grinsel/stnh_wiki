# The Phoenix has been destroyed

- **Type:** Event
- **ID:** `STH_borg_story.94`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.94](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.94)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The Phoenix has been destroyed (text key `STH_borg_story.94.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The small ship explodes in a sudden but powerful ball of fire taking with it humanity's future. It's unclear what exactly caused the warp drive to fail and whether anything could have been done to have prevented its destruction.

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_borg_story.94.a`

### Effects

- Set country flag *"first_contact_phoneix_destroyed"*
- Trigger event [STH_borg_story.95](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md)
- **If the following is true:**
  - Country flag *"first_contact_captain"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"sth_first_contact_leader"* is set
    - **Kill leader:**
      - Show Notification: **yes**

### Triggers events

- [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)

### Flags set

`first_contact_phoneix_destroyed`

## Triggered By (1)

Events that fire this event:

- [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`) - via option 1 "Go to warp."

## Triggers (1)

Events this event fires:

- [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [The Phoenix has been destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.94.md) (`STH_borg_story.94`) <- **this event**

## Flags set by this event

`first_contact_phoneix_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
