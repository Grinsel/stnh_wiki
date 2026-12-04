# Cheron Held in Reserve

- **Type:** Event
- **ID:** `STH_war_story.128`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.128](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.128)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Cheron Held in Reserve (text key `STH_war_story.128.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Even with the Aenar pattern assessments in hand, the Council has chosen caution. The analysis may be sharper than anything else in our possession, but the risk of committing Starfleet to a false center of gravity remains too great. Cheron will be watched, not stormed.

## Description variant 2 of 3

The war has stretched our lines and sharpened every argument inside the Council. However promising Cheron may look on the map, Starfleet Command judges that the logistical burden of forcing the issue now outweighs the advantage a single victory there might offer.

## Description variant 3 of 3

Starfleet has not ignored the reports from Cheron, but neither has it chosen to hurl ships into a battle built on partial signals, enemy deception, and political impatience. The system will remain under observation while the war is prosecuted elsewhere.

Cheron may yet matter, but not today.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"battle_of_cheron_resolved"*

## Options (1)

1. Then Cheron will remain watched, not fought.

## Option 1 of 1: Then Cheron will remain watched, not fought.

Button text key: `STH_war_story.128.a`

### Effects

- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - **If the following is true:**
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_war_story.129](https://www.stnewhorizons.org/ai/events/STH_war_story.129.md) after 3 days

### Triggers events

- [Earth Holds Back at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.129.md) (`STH_war_story.129`)

## Triggered By (1)

Events that fire this event:

- [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) (`STH_war_story.53`) - via option 2 "It is too risky."

## Triggers (1)

Events this event fires:

- [Earth Holds Back at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.129.md) (`STH_war_story.129`) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)
- depth 5: [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) (`STH_war_story.53`)
- depth 6: [Cheron Held in Reserve](https://www.stnewhorizons.org/ai/events/STH_war_story.128.md) (`STH_war_story.128`) <- **this event**

## Flags set by this event

`battle_of_cheron_resolved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
