# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1109`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1109](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad3` ([image](https://www.stnewhorizons.org/pictures/skorrJihad3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The skimmer has barely passed a hundred kilometres before it is forced down again by a gravitic inhibitor field generated from a series of red crystals following the banks of a river of lava.

The team debate their next move. Tzscci volunteers to help drag the skimmer across the river using the Tholian's natural affinity for the lava coupled with the remaining output of the skimmer's antigrav nacelles to keep the occupants safe.

## Options (3)

1. Follow Tzscci's plan.
2. Send the team over one by one in the skimmer.
3. Use Sord to counter the inhibitor field.

## Option 1 of 3: Follow Tzscci's plan.

Button text key: `STH_federation_story.1109.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_federation_story.1110](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md)
    - **20:**
      - Trigger event [STH_federation_story.1111](https://www.stnewhorizons.org/ai/events/STH_federation_story.1111.md)
    - **20:**
      - Trigger event [STH_federation_story.1112](https://www.stnewhorizons.org/ai/events/STH_federation_story.1112.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md) (`STH_federation_story.1110`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1111.md) (`STH_federation_story.1111`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1112.md) (`STH_federation_story.1112`)

## Option 2 of 3: Send the team over one by one in the skimmer.

Button text key: `STH_federation_story.1109.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_federation_story.1113](https://www.stnewhorizons.org/ai/events/STH_federation_story.1113.md)
    - **60:**
      - Trigger event [STH_federation_story.1114](https://www.stnewhorizons.org/ai/events/STH_federation_story.1114.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1113.md) (`STH_federation_story.1113`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1114.md) (`STH_federation_story.1114`)

## Option 3 of 3: Use Sord to counter the inhibitor field.

Button text key: `STH_federation_story.1109.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"skorr_jihad_companion_1_dead"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_federation_story.1115](https://www.stnewhorizons.org/ai/events/STH_federation_story.1115.md)
    - **50:**
      - Trigger event [STH_federation_story.1116](https://www.stnewhorizons.org/ai/events/STH_federation_story.1116.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1115.md) (`STH_federation_story.1115`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1116.md) (`STH_federation_story.1116`)

## Triggered By (5)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md) (`STH_federation_story.1104`) - via option 1 "Excellent."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1105.md) (`STH_federation_story.1105`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1106.md) (`STH_federation_story.1106`) - via option 1 "Unfortunate."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1107.md) (`STH_federation_story.1107`) - via option 1 "Understood."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1108.md) (`STH_federation_story.1108`) - via option 1 "Understood."

## Triggers (7)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md) (`STH_federation_story.1110`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1111.md) (`STH_federation_story.1111`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1112.md) (`STH_federation_story.1112`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1113.md) (`STH_federation_story.1113`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1114.md) (`STH_federation_story.1114`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1115.md) (`STH_federation_story.1115`) - from option 3
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1116.md) (`STH_federation_story.1116`) - from option 3

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 10.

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
- depth 10: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
