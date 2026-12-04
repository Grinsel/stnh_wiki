# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1122`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1122](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1122)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad5` ([image](https://www.stnewhorizons.org/pictures/skorrJihad5.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The glacier stretches for kilometres, a surface that appears flat but which conceals deep crevices. TChar declares his intention to press on ahead on his own, using his powerful wings to bypass the treacherous ice below.

The team debate who should take the lead and chart a safe path across the glacier. Lara volunteers, claiming her people's natural subarctic environment makes her the ideal choice.

## Options (2)

1. Lara to take the lead.
2. \[skorr_jihad_leader.GetName\] to take the lead.

## Option 1 of 2: Lara to take the lead.

Button text key: `STH_federation_story.1122.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_federation_story.1123](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md)
    - **5:**
      - Trigger event [STH_federation_story.1124](https://www.stnewhorizons.org/ai/events/STH_federation_story.1124.md)
    - **25:**
      - Trigger event [STH_federation_story.1125](https://www.stnewhorizons.org/ai/events/STH_federation_story.1125.md)
    - **15:**
      - Trigger event [STH_federation_story.1126](https://www.stnewhorizons.org/ai/events/STH_federation_story.1126.md)
    - **15:**
      - Trigger event [STH_federation_story.1127](https://www.stnewhorizons.org/ai/events/STH_federation_story.1127.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1124.md) (`STH_federation_story.1124`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1125.md) (`STH_federation_story.1125`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1126.md) (`STH_federation_story.1126`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1127.md) (`STH_federation_story.1127`)

## Option 2 of 2: \[skorr_jihad_leader.GetName\] to take the lead.

Button text key: `STH_federation_story.1122.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_federation_story.1128](https://www.stnewhorizons.org/ai/events/STH_federation_story.1128.md)
    - **40:**
      - Trigger event [STH_federation_story.1129](https://www.stnewhorizons.org/ai/events/STH_federation_story.1129.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1128.md) (`STH_federation_story.1128`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1129.md) (`STH_federation_story.1129`)

## Triggered By (4)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1119.md) (`STH_federation_story.1119`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1120.md) (`STH_federation_story.1120`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1121.md) (`STH_federation_story.1121`) - via option 1 "Understood."

## Triggers (7)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1124.md) (`STH_federation_story.1124`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1125.md) (`STH_federation_story.1125`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1126.md) (`STH_federation_story.1126`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1127.md) (`STH_federation_story.1127`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1128.md) (`STH_federation_story.1128`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1129.md) (`STH_federation_story.1129`) - from option 2

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
