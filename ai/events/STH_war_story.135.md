# STH_war_story.135

- **Type:** Event
- **ID:** `STH_war_story.135`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.135](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.135)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Target "united federation of planets" exists
- Is at war with Target "united federation of planets"
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "CHERON DEBUG: forcing Romulan Cheron plan selection"*
- Trigger event [STH_war_story.119](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) after 1 days

## Triggers (1)

Events this event fires:

- [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md)
- depth 4: [`STH_war_story.135`](https://www.stnewhorizons.org/ai/events/STH_war_story.135.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
