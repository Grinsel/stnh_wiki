# Message from the Psi Commune

- **Type:** Event
- **ID:** `STH_undine_story.60`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.60](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Message from the Psi Commune (text key `STH_undine_story.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

\[Root.GetLeaderTitle\] \[Root.GetLeaderName\], I am \[leader1.GetName\] and I represent a part of the hive wishing to evaluate our future. With the decision to avoid war against the impure, many within the commune believe now is the time to abandon our infestation ways and adopt a more adaptive approach to how we deal with these new lifeforms.

Abandoning our ways will allow us to open traditional communication channels, but once we have started down this path there is no turning back.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this as target *"leader1"*

## Options (4)

1. What do you want?
2. What will this mean to the Undine?
3. Abandon the old ways.
4. The old ways serve us best.

## Option 1 of 4: What do you want?

Button text key: `STH_undine_story.60.a`

### Effects

- **Response text:** Many within the hives believe that whilst we are clearly superior to other species, it might be time to take a fresh approach to how we deal with these new species.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What will this mean to the Undine?

Button text key: `STH_undine_story.60.b`

### Effects

- **Response text:** We will abandon our plans to infest the galaxy and spread our biologic will. We will purge this from our way of living and in turn attempt diplomatic relations with these species.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Abandon the old ways.

Button text key: `STH_undine_story.60.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_undine_story.61](https://www.stnewhorizons.org/ai/events/STH_undine_story.61.md) after 5 days

### Triggers events

- [The Undine Supremacy](https://www.stnewhorizons.org/ai/events/STH_undine_story.61.md) (`STH_undine_story.61`)

## Option 4 of 4: The old ways serve us best.

Button text key: `STH_undine_story.60.d`

## Triggered By (1)

Events that fire this event:

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`) - via option 2 "No War."

## Triggers (1)

Events this event fires:

- [The Undine Supremacy](https://www.stnewhorizons.org/ai/events/STH_undine_story.61.md) (`STH_undine_story.61`) - from option 3

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [Message from the Psi Commune](https://www.stnewhorizons.org/ai/events/STH_undine_story.60.md) (`STH_undine_story.60`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
