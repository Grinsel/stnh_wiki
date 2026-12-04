# STH_war_story.137

- **Type:** Event
- **ID:** `STH_war_story.137`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.137](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.137)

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
- Country flag *"cheron_victory"* is set
- **Not:** Country flag *"cheron_peace_pressure_applied"* is set
- Target "romulan star empire" exists
- Target "planet cheron" exists
- Is at war with Target "romulan star empire"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cheron_peace_pressure_applied"*
- *Log: "CHERON DEBUG: post-victory peace pressure applied to Romulan war exhaustion"*
- **Add Static War Exhaustion:**
  - Attacker: Root
  - Location: Event Target:Planet Cheron
  - +1 Value For Planet Destruction
- **If the following is true:**
  - Country flag *"cheron_victory_clean"* is set
- **Then do:**
  - **Add Static War Exhaustion:**
    - Attacker: Root
    - Location: Event Target:Planet Cheron
    - +0.5 Value For Planet Destruction
- **Target "romulan star empire":**
  - Set country flag *"romulan_cheron_status_quo_pressure"* (720 days)

## Triggered By (1)

Events that fire this event:

- [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`) - via option 1 "Understood."

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)
- depth 6: [Victory at \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.56.md) (`STH_war_story.56`)
- depth 7: [`STH_war_story.137`](https://www.stnewhorizons.org/ai/events/STH_war_story.137.md) <- **this event**

## Flags set by this event

`cheron_peace_pressure_applied`, `romulan_cheron_status_quo_pressure`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
