# Leader Assimilated

- **Type:** Event
- **ID:** `STH_borg.6301`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6301](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Leader Assimilated (text key `STH_borg.6301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation2` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

In a disastrous turn of events, our leader aboard the \[From.GetName\] has been abducted and assimilated by the Borg. \[FromFrom.GetSheHeCap\] has hailed our forces, demanding our immediate surrender. We must consider the dire reality that we are now fighting against the knowledge and experience of the person \[FromFrom.GetSheHe\] once was.

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Options (1)

1. This cannot be!

## Option 1 of 1: This cannot be!

Button text key: `STH_borg.6301.a`

## Triggered By (2)

Events that fire this event:

- [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6300.md) (`STH_borg.6300`) - via its own effects (not a specific option)
- [Cube Confrontation](https://www.stnewhorizons.org/ai/events/STH_borg_story.121.md) (`STH_borg_story.121`) - via option 1 "What could they want with our people?"

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [Cube Confrontation](https://www.stnewhorizons.org/ai/events/STH_borg_story.121.md) (`STH_borg_story.121`)
- depth 8: [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) (`STH_borg.6301`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
