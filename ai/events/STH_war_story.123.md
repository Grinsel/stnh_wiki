# The Cheron Feint

- **Type:** Event
- **ID:** `STH_war_story.123`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.123](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** The Cheron Feint (text key `STH_war_story.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanStarfleet` ([image](https://www.stnewhorizons.org/pictures/romulan_starfleet_standoff.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Cheron will serve as a false center of gravity while our true pressure falls elsewhere. The Federation may watch the system closely, but that vigilance is itself the weapon: every fleet held in anticipation of Cheron is a fleet not screening another frontier.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Country flag *"cheron_romulan_feint"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cheron_romulan_feint_executed"*
- Trigger event [STH_war_story.127](https://www.stnewhorizons.org/ai/events/STH_war_story.127.md) after 90 days (random delay up to 30 days)

## Options (1)

1. Let them chase shadows.

## Option 1 of 1: Let them chase shadows.

Button text key: `STH_war_story.123.a`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Shadows over Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.127.md) (`STH_war_story.127`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md)
- depth 4: [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md)
- depth 5: [The Cheron Feint](https://www.stnewhorizons.org/ai/events/STH_war_story.123.md) (`STH_war_story.123`) <- **this event**

## Flags set by this event

`cheron_romulan_feint_executed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
