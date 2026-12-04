# Romulan Operational Briefing

- **Type:** Event
- **ID:** `STH_war_story.120`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.120](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Romulan Operational Briefing (text key `STH_war_story.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

The Federation has finally answered our provocations with open war. Reports from the frontier suggest that Cheron could become the focal point of the next major clash, but that need not mean we fight on terms chosen by Earth.

How shall the Star Empire answer?

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Is player-controlled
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

## Options (3)

1. Commit the staging fleets.
2. Turn Cheron into a trap.
3. Use Cheron as a feint.

## Option 1 of 3: Commit the staging fleets.

Button text key: `STH_war_story.120.a`

### Effects

- Set country flag *"cheron_romulan_commit"*
- Trigger event [STH_war_story.124](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) after 1 days

### Triggers events

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md)

### Flags set

`cheron_romulan_commit`

## Option 2 of 3: Turn Cheron into a trap.

Button text key: `STH_war_story.120.b`

### Effects

- Set country flag *"cheron_romulan_trap"*
- Trigger event [STH_war_story.124](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) after 1 days

### Triggers events

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md)

### Flags set

`cheron_romulan_trap`

## Option 3 of 3: Use Cheron as a feint.

Button text key: `STH_war_story.120.c`

### Effects

- Set country flag *"cheron_romulan_feint"*
- Trigger event [STH_war_story.124](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) after 1 days

### Triggers events

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md)

### Flags set

`cheron_romulan_feint`

## Triggered By (1)

Events that fire this event:

- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) (`STH_war_story.52`) - via option 1 "War is declared."

## Triggers (1)

Events this event fires:

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) (`STH_war_story.52`)
- depth 4: [Romulan Operational Briefing](https://www.stnewhorizons.org/ai/events/STH_war_story.120.md) (`STH_war_story.120`) <- **this event**

## Flags set by this event

`cheron_romulan_commit`, `cheron_romulan_feint`, `cheron_romulan_plan_locked`, `cheron_romulan_trap`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
