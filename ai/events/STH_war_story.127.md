# Shadows over Cheron

- **Type:** Event
- **ID:** `STH_war_story.127`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.127](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.127)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Shadows over Cheron (text key `STH_war_story.127.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanStarfleet` ([image](https://www.stnewhorizons.org/pictures/romulan_starfleet_standoff.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

The feint at Cheron has achieved exactly what was intended. Federation attention has been drawn toward a false center of gravity, fleet dispositions have become cautious and reactive, and the initiative has slipped back toward the Star Empire.

No decisive battle was fought there, but that is precisely the point: Cheron has influenced the war without ever becoming its battlefield.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Country flag *"cheron_romulan_feint_executed"* is set
- **Not:** Country flag *"cheron_romulan_feint_success"* is set
- Target "united federation of planets" exists
- Is at war with Target "united federation of planets"
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cheron_romulan_feint_success"*
- Set global flag *"battle_of_cheron_resolved"*

## Options (1)

1. Shadows over Cheron.

## Option 1 of 1: Shadows over Cheron.

Button text key: `STH_war_story.127.a`

### Effects

- Gain Unity +25, Influence +20
- ***Behind the scenes:***
  - **Add Static War Exhaustion:**
    - Attacker: Event Target:United Federation Of Planets
    - Location: Event Target:Planet Cheron
    - +0.25 Value For Planet Destruction

## Triggered By (2)

Events that fire this event:

- [The Cheron Feint](https://www.stnewhorizons.org/ai/events/STH_war_story.123.md) (`STH_war_story.123`) - via its own effects (not a specific option)
- [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [Shadows over Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.127.md) (`STH_war_story.127`) <- **this event**

## Flags set by this event

`battle_of_cheron_resolved`, `cheron_romulan_feint_success`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
