# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.132`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.132](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.132)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.132.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

This is \[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\]. We have recently recovered what appears to be an infant changeling.

In order to return it to its people, we would expect a modest reward for our help in the matter - 250 and 250 .

## Options (3)

1. It is a price worth paying.
2. Such insolence invites war!
3. Reject the terms.

## Option 1 of 3: It is a price worth paying.

Button text key: `STH_dominion_story.132.a`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 250
- Has Energy Credits: Amount: at least 250

### Effects

- Gain Minerals -250, Energy Credits -250
- ***Behind the scenes:***
  - **The source:**
    - Small Economy Bundle: **yes**
    - Trigger event [STH_dominion_story.136](https://www.stnewhorizons.org/ai/events/STH_dominion_story.136.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.136.md) (`STH_dominion_story.136`)

## Option 2 of 3: Such insolence invites war!

Button text key: `STH_dominion_story.132.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_dominion_story.137](https://www.stnewhorizons.org/ai/events/STH_dominion_story.137.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.137.md) (`STH_dominion_story.137`)

## Option 3 of 3: Reject the terms.

Button text key: `STH_dominion_story.132.c`

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_dominion_story.138](https://www.stnewhorizons.org/ai/events/STH_dominion_story.138.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.138.md) (`STH_dominion_story.138`)

## Triggered By (1)

Events that fire this event:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`) - via option 2 "Surely a modest reward is in order?"

## Triggers (3)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.136.md) (`STH_dominion_story.136`) - from option 1
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.137.md) (`STH_dominion_story.137`) - from option 2
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.138.md) (`STH_dominion_story.138`) - from option 3

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.132.md) (`STH_dominion_story.132`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
