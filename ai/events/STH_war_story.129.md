# Earth Holds Back at Cheron

- **Type:** Event
- **ID:** `STH_war_story.129`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.129](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.129)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Earth Holds Back at Cheron (text key `STH_war_story.129.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_war_story_events.txt`

## Description

A terse Federation communiqué has reached the Praetor's court. Starfleet has chosen not to force the issue at Cheron, citing incomplete intelligence and wider strategic demands. Earth does not deny the system's importance, but it is plainly unwilling to stake the war's next phase on Romulan timing alone.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- The source exists

## Options (2)

1. The Senate will call this Federation hesitation.
2. End the transmission.

## Option 1 of 2: The Senate will call this Federation hesitation.

Button text key: `STH_war_story.129.a`

### Effects

- **Response text:** Then keep your Council behind its speeches. The frontier will remember which power was willing to commit.
- *Dialog only - no gameplay effects*

## Option 2 of 2: End the transmission.

Button text key: `STH_war_story.129.b`

## Triggered By (1)

Events that fire this event:

- [Cheron Held in Reserve](https://www.stnewhorizons.org/ai/events/STH_war_story.128.md) (`STH_war_story.128`) - via option 1 "Then Cheron will remain watched, not fought."

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)
- depth 5: [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) (`STH_war_story.53`)
- depth 6: [Cheron Held in Reserve](https://www.stnewhorizons.org/ai/events/STH_war_story.128.md) (`STH_war_story.128`)
- depth 7: [Earth Holds Back at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.129.md) (`STH_war_story.129`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
