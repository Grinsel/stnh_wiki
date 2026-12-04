# April fourth, two thousand sixty-three

- **Type:** Event
- **ID:** `STH_borg_story.75`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.75](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.75)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** April fourth, two thousand sixty-three (text key `STH_borg_story.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTOSEra` ([image](https://www.stnewhorizons.org/pictures/borgTOSEra.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Emerging through the vortex, with their shields and sensors offline, the crew of \[sth_first_contact_ship.GetName\] quickly confirm that they have travelled back to April 4th 2063, the day before First Contact between Earth and the Vulcans. The Borg sphere can be seen concentrating its fire on a small spot on the North American continent.

## Options (1)

1. Destroy the Sphere.

## Option 1 of 1: Destroy the Sphere.

Button text key: `STH_borg_story.75.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 10`
        - **For any owned leader where:**
          - Leader flag *"sth_first_contact_leader"* is set
          - **Any one of:**
            - Is Hero: **yes**
            - Has Total Skill: more than 4
      - Trigger event [STH_borg_story.76](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) after 2 days
    - **10:**
      - Trigger event [STH_borg_story.77](https://www.stnewhorizons.org/ai/events/STH_borg_story.77.md) after 2 days

### Triggers events

- [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`)
- [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.77.md) (`STH_borg_story.77`)

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.74`](https://www.stnewhorizons.org/ai/events/STH_borg_story.74.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`) - from option 1
- [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.77.md) (`STH_borg_story.77`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`)
- depth 13: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`)
- depth 14: [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`)
- depth 15: [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`)
- depth 16: [April fourth, two thousand sixty-three](https://www.stnewhorizons.org/ai/events/STH_borg_story.75.md) (`STH_borg_story.75`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
