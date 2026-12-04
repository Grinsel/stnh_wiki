# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1117`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1117](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad4` ([image](https://www.stnewhorizons.org/pictures/skorrJihad4.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The loss of the skimmer is a severe blow to the mission. While tricorder readings indicate the Soul is now less than 300km away, a range of mountains sit between it and the team.

Two approaches are available, a shorter mountain pass that cuts directly through the range, and a valley tens of miles to the south.

## Options (2)

1. Take the mountain pass.
2. Take the valley.

## Option 1 of 2: Take the mountain pass.

Button text key: `STH_federation_story.1117.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_federation_story.1118](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md)
    - **20:**
      - Trigger event [STH_federation_story.1119](https://www.stnewhorizons.org/ai/events/STH_federation_story.1119.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1119.md) (`STH_federation_story.1119`)

## Option 2 of 2: Take the valley.

Button text key: `STH_federation_story.1117.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_federation_story.1120](https://www.stnewhorizons.org/ai/events/STH_federation_story.1120.md)
    - **50:**
      - Trigger event [STH_federation_story.1121](https://www.stnewhorizons.org/ai/events/STH_federation_story.1121.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1120.md) (`STH_federation_story.1120`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1121.md) (`STH_federation_story.1121`)

## Triggered By (7)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md) (`STH_federation_story.1110`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1111.md) (`STH_federation_story.1111`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1112.md) (`STH_federation_story.1112`) - via option 1 "Unfortunate."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1113.md) (`STH_federation_story.1113`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1114.md) (`STH_federation_story.1114`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1115.md) (`STH_federation_story.1115`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1116.md) (`STH_federation_story.1116`) - via option 1 "Understood."

## Triggers (4)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1119.md) (`STH_federation_story.1119`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1120.md) (`STH_federation_story.1120`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1121.md) (`STH_federation_story.1121`) - from option 2

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`)
- depth 8: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
