# Locutus Acquired

- **Type:** Event
- **ID:** `STH_borg_story.122`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.122](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.122)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Locutus Acquired (text key `STH_borg_story.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation1` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Cube 100359 reports that it has encountered a vessel belonging to the \[From.Owner.GetName\] and subsequently abducted an individual from their primitive leadership hierarchy. This drone's mind possesses extensive data regarding its species' technology and battle strategies. We have assimilated this leader, now designated \[FromFrom.GetName\], to aid in the current operation.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- FromFrom exists

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

## Triggered By (1)

Events that fire this event:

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
- depth 8: [Locutus Acquired](https://www.stnewhorizons.org/ai/events/STH_borg_story.122.md) (`STH_borg_story.122`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
