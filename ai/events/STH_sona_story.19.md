# STH_sona_story.19

- **Type:** Event
- **ID:** `STH_sona_story.19`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.19](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_sona_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_sona_story.5](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) after 3 days
  - **50:**
    - Trigger event [STH_sona_story.16](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) after 3 days

## Triggered By (2)

Events that fire this event:

- [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`) - via option 3 "Begin the operation."
- [Scientist gone rogue](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) (`STH_sona_story.14`) - via option 1 "Send a ship to the Briar Patch."

## Triggers (2)

Events this event fires:

- [The Ba'ku mission has been rejected](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) (`STH_sona_story.5`) - from the event's own effects (not a specific option)
- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
