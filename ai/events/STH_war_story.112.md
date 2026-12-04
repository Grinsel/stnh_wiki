# STH_war_story.112

- **Type:** Event
- **ID:** `STH_war_story.112`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.112](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.112)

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

- Country flag *"united_federation_of_planets"* is set
- Is at war with Target "romulan star empire"
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"cheron_intel_aenar"* is set
- **Then do:**
  - Trigger event [STH_war_story.53](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) after 60 days (random delay up to 20 days)
- **Otherwise, if:**
  - Country flag *"cheron_intel_andorian"* is set
- **Then do:**
  - Trigger event [STH_war_story.53](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) after 75 days (random delay up to 25 days)
- **Otherwise, if:**
  - Country flag *"cheron_plan_aggressive"* is set
- **Then do:**
  - Trigger event [STH_war_story.53](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) after 45 days (random delay up to 20 days)
- **Otherwise, if:**
  - Country flag *"cheron_plan_measured"* is set
- **Then do:**
  - Trigger event [STH_war_story.53](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) after 90 days (random delay up to 30 days)
- **Otherwise:**
  - Trigger event [STH_war_story.53](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) after 140 days (random delay up to 40 days)
- Remove country flag *"cheron_operation_pending"*

## Triggered By (2)

Events that fire this event:

- [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`) - via option 1 "Authorize a decisive strike.", option 2 "Verify the intelligence before we commit.", option 3 "Consolidate our logistics and prepare thoroughly."
- [Andorian Intelligence Review](https://www.stnewhorizons.org/ai/events/STH_war_story.111.md) (`STH_war_story.111`) - via option 1 "Incorporate their analysis into the strike plan.", option 2 "Thank them, but let Starfleet proceed alone."

## Triggers (1)

Events this event fires:

- [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) (`STH_war_story.53`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
