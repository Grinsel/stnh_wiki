# STH_war_story.119

- **Type:** Event
- **ID:** `STH_war_story.119`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.119](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.119)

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
- **Not:** Country flag *"cheron_romulan_plan_locked"* is set
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cheron_romulan_plan_locked"*
- Remove country flag *"cheron_romulan_commit"*
- Remove country flag *"cheron_romulan_trap"*
- Remove country flag *"cheron_romulan_feint"*
- Remove country flag *"cheron_romulan_trap_active"*
- Remove country flag *"cheron_romulan_feint_executed"*
- Remove country flag *"cheron_romulan_feint_success"*
- **If the following is true:**
  - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"category":"all"},{"value":{"\>=":"superior"}}\]
- **Then do:**
  - **Randomly choose one of:**
    - **55:**
      - Set country flag *"cheron_romulan_commit"*
    - **35:**
      - Set country flag *"cheron_romulan_trap"*
    - **10:**
      - Set country flag *"cheron_romulan_feint"*
- **Otherwise, if:**
  - Relative power: \[{"who":"event_target:united_federation_of_planets"},{"category":"all"},{"value":{"\>=":"equivalent"}}\]
- **Then do:**
  - **Randomly choose one of:**
    - **35:**
      - Set country flag *"cheron_romulan_commit"*
    - **45:**
      - Set country flag *"cheron_romulan_trap"*
    - **20:**
      - Set country flag *"cheron_romulan_feint"*
- **Otherwise:**
  - **Randomly choose one of:**
    - **5:**
      - Set country flag *"cheron_romulan_commit"*
    - **35:**
      - Set country flag *"cheron_romulan_trap"*
    - **60:**
      - Set country flag *"cheron_romulan_feint"*
- Trigger event [STH_war_story.124](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) after 1 days

## Triggered By (3)

Events that fire this event:

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) - via option 1 "We will defend ourselves."
- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) - via option 2 "We declare War!"
- [`STH_war_story.135`](https://www.stnewhorizons.org/ai/events/STH_war_story.135.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md) <- **this event**

## Flags set by this event

`cheron_romulan_commit`, `cheron_romulan_feint`, `cheron_romulan_plan_locked`, `cheron_romulan_trap`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
