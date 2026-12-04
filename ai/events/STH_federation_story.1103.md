# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1103`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1103](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad3` ([image](https://www.stnewhorizons.org/pictures/skorrJihad3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Beaming to the L'Karedari moon Yoali via a Skorr long range transporter, the team spend several hours checking their supplies and loading them onto the skimmer provided.

Resupply will prove difficult as ionic storms across L'Karedari system prevent approach and transport windows are fleeting.

Starting in the direction of the skimmer's sensors place the Soul in, the team spend several hours in discussion - who would gain from stealing the Soul? - across an eerie volcanic landscape. A stray boulder strikes the skimmer's antigrav nacelles sending it slowly descending to the ground.

Several hundred metres away from the skimmer the red glow of lava inches toward the team.

## Options (2)

1. Sord should lead the repair effort.
2. \[skorr_jihad_leader.GetName\] should lead the repair effort.

## Option 1 of 2: Sord should lead the repair effort.

Button text key: `STH_federation_story.1103.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_federation_story.1104](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md)
    - **20:**
      - Trigger event [STH_federation_story.1105](https://www.stnewhorizons.org/ai/events/STH_federation_story.1105.md)
    - **20:**
      - Trigger event [STH_federation_story.1106](https://www.stnewhorizons.org/ai/events/STH_federation_story.1106.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md) (`STH_federation_story.1104`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1105.md) (`STH_federation_story.1105`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1106.md) (`STH_federation_story.1106`)

## Option 2 of 2: \[skorr_jihad_leader.GetName\] should lead the repair effort.

Button text key: `STH_federation_story.1103.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_federation_story.1107](https://www.stnewhorizons.org/ai/events/STH_federation_story.1107.md)
    - **60:**
      - Trigger event [STH_federation_story.1108](https://www.stnewhorizons.org/ai/events/STH_federation_story.1108.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1107.md) (`STH_federation_story.1107`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1108.md) (`STH_federation_story.1108`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1102.md) (`STH_federation_story.1102`) - via option 1 "Understood."

## Triggers (5)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md) (`STH_federation_story.1104`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1105.md) (`STH_federation_story.1105`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1106.md) (`STH_federation_story.1106`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1107.md) (`STH_federation_story.1107`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1108.md) (`STH_federation_story.1108`) - from option 2

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`)
- depth 8: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md) (`STH_federation_story.1110`)
- depth 10: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md) (`STH_federation_story.1104`)
- depth 12: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) (`STH_federation_story.1103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
