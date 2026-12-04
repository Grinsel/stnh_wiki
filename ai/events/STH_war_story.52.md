# Message from Earth

- **Type:** Event
- **ID:** `STH_war_story.52`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.52](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Message from Earth (text key `STH_war_story.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Praetor \[romulan_star_empire.ruler.GetName\], your continued attacks against the United Federation of Planets has been noted and will stop now, you have endangered the lives of our citizens and caused significant damage to our property. The Federation might be new, but we are not weak and we will defend ourselves against any and all threats.

Prepare for War!

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "romulan star empire"

## Options (1)

1. War is declared.

## Option 1 of 1: War is declared.

Button text key: `STH_war_story.52.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"romulan_star_empire"* is set
    - Is player-controlled
    - Target "united federation of planets" exists
    - Is at war with Target "united federation of planets"
    - **Not:** Country flag *"cheron_romulan_plan_locked"* is set
    - **Not:** Global flag *"battle_of_cheron_started"* is set
    - **Not:** Global flag *"battle_of_cheron_finished"* is set
  - **Then do:**
    - Trigger event [STH_war_story.120](https://www.stnewhorizons.org/ai/events/STH_war_story.120.md) after 45 days (random delay up to 20 days)

### Triggers events

- [Romulan Operational Briefing](https://www.stnewhorizons.org/ai/events/STH_war_story.120.md) (`STH_war_story.120`)

## Triggered By (2)

Events that fire this event:

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) - via option 1 "We will defend ourselves."
- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) - via option 2 "We declare War!"

## Triggers (1)

Events this event fires:

- [Romulan Operational Briefing](https://www.stnewhorizons.org/ai/events/STH_war_story.120.md) (`STH_war_story.120`) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.52.md) (`STH_war_story.52`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
