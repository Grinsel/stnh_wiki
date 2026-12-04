# Failed to achieve warp speed

- **Type:** Event
- **ID:** `STH_borg_story.92`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.92](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.92)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Failed to achieve warp speed (text key `STH_borg_story.92.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phoenix_1` ([image](https://www.stnewhorizons.org/pictures/phoenix_1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The warp drive fails to deliver as the Phoenix limps along as the power levels appear to fluctuate. The crew frantically search for the source of the issue as the window to make the warp flight slowly closes, Suddenly the panel turns green and they are ready to re-attempt the journey.

## Options (1)

1. Go to warp.

## Option 1 of 1: Go to warp.

Button text key: `STH_borg_story.92.a`

### Effects

- Set country flag *"first_contact_phoneix_no_warp"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 5`
        - Country flag *"first_contact_cochrane_alive"* is set
      - Trigger event [STH_borg_story.93](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md)
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - Country flag *"first_contact_cochrane_alive"* is set
      - Trigger event [STH_borg_story.94](https://www.stnewhorizons.org/ai/events/STH_borg_story.94.md)

### Triggers events

- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md) (`STH_borg_story.93`)
- [The Phoenix has been destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.94.md) (`STH_borg_story.94`)

### Flags set

`first_contact_phoneix_no_warp`

## Triggered By (1)

Events that fire this event:

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`) - via option 1 "Warp speed.", option 2 "Go to warp."

## Triggers (2)

Events this event fires:

- [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md) (`STH_borg_story.93`) - from option 1
- [The Phoenix has been destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.94.md) (`STH_borg_story.94`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md) (`STH_borg_story.93`)
- depth 7: [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`) <- **this event**

## Flags set by this event

`first_contact_phoneix_no_warp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
