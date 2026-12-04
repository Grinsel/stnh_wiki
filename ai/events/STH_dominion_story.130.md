# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.130`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.130](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

You dare to attempt to blackmail us? What do you expect out of this?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
  - Remember this as target *"changeling_empire"*

## Options (4)

1. We ask only to cover our costs.
2. Surely a modest reward is in order?
3. We know how much you value the changeling!
4. You misunderstand, this is our gift...

## Option 1 of 4: We ask only to cover our costs.

Button text key: `STH_dominion_story.130.a`

### Effects

- ***Behind the scenes:***
  - **Target "changeling empire":**
    - Trigger event [STH_dominion_story.131](https://www.stnewhorizons.org/ai/events/STH_dominion_story.131.md)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.131.md) (`STH_dominion_story.131`)

## Option 2 of 4: Surely a modest reward is in order?

Button text key: `STH_dominion_story.130.b`

### Effects

- ***Behind the scenes:***
  - **Target "changeling empire":**
    - Trigger event [STH_dominion_story.132](https://www.stnewhorizons.org/ai/events/STH_dominion_story.132.md)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.132.md) (`STH_dominion_story.132`)

## Option 3 of 4: We know how much you value the changeling!

Button text key: `STH_dominion_story.130.c`

### Effects

- ***Behind the scenes:***
  - **Target "changeling empire":**
    - Trigger event [STH_dominion_story.133](https://www.stnewhorizons.org/ai/events/STH_dominion_story.133.md)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.133.md) (`STH_dominion_story.133`)

## Option 4 of 4: You misunderstand, this is our gift...

Button text key: `STH_dominion_story.130.d`

### Effects

- ***Behind the scenes:***
  - **Target "changeling empire":**
    - Trigger event [STH_dominion_story.134](https://www.stnewhorizons.org/ai/events/STH_dominion_story.134.md)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.134.md) (`STH_dominion_story.134`)

## Triggered By (1)

Events that fire this event:

- [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`) - via option 3 "Ransom the changeling to the \[changeling_empire.GetName\]."

## Triggers (4)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.131.md) (`STH_dominion_story.131`) - from option 1
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.132.md) (`STH_dominion_story.132`) - from option 2
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.133.md) (`STH_dominion_story.133`) - from option 3
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.134.md) (`STH_dominion_story.134`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
