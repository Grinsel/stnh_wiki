# STH_war_story.118

- **Type:** Event
- **ID:** `STH_war_story.118`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.118](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.118)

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
- Is AI-controlled
- Target "romulan star empire" exists
- Is at war with Target "romulan star empire"
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"cheron_plan_aggressive"*
- Remove country flag *"cheron_plan_measured"*
- Remove country flag *"cheron_plan_logistical"*
- Remove country flag *"cheron_intel_andorian"*
- Remove country flag *"cheron_intel_aenar"*
- **If the following is true:**
  - Relative power: \[{"who":"event_target:romulan_star_empire"},{"category":"all"},{"value":{"\>=":"superior"}}\]
- **Then do:**
  - Set country flag *"cheron_plan_aggressive"*
  - Trigger event [STH_war_story.125](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) after 45 days (random delay up to 20 days)
- **Otherwise, if:**
  - Relative power: \[{"who":"event_target:romulan_star_empire"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **Then do:**
  - Set country flag *"cheron_plan_measured"*
  - Trigger event [STH_war_story.125](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) after 90 days (random delay up to 30 days)
- **Otherwise:**
  - Set country flag *"cheron_plan_logistical"*
  - Trigger event [STH_war_story.125](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) after 140 days (random delay up to 40 days)

## Triggered By (2)

Events that fire this event:

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) - via option 1 "We will defend ourselves."
- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) - via option 2 "We declare War!"

## Triggers (1)

Events this event fires:

- [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md) <- **this event**

## Flags set by this event

`cheron_plan_aggressive`, `cheron_plan_logistical`, `cheron_plan_measured`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
